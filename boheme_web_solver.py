"""
BOHEME web compatibility adapter.

Bachelorthesis.py remains the hydraulic solver.
This file only adapts the browser schematic to it
and fixes known interface/parsing inconsistencies.
"""

from Bachelorthesis import (
    Network as ThesisNetwork,
    Component,
    PA_PER_BAR,
    GROUND,
    KIND_R,
    KIND_RZ,
    KIND_RK,
    KIND_RR,
    KIND_RL,
    KIND_P,
    KIND_U,
    KIND_UCP,
    KIND_UPR,
    KIND_UCV,
    KIND_UPT,
    KIND_UPM,
)


class WebNetwork(ThesisNetwork):

    def LoesungsVektor(self, A, b):
        import numpy as np
        x = super().LoesungsVektor(A, b)
        if x is not None and np.all(np.isfinite(np.asarray(x[1:], dtype=float))):
            return x
        n = self.Nnode
        M = np.array([[A[i][j] for j in range(1, n + 1)] for i in range(1, n + 1)], dtype=float)
        rhs = np.array([b[i] for i in range(1, n + 1)], dtype=float)
        off = np.abs(M[~np.eye(n, dtype=bool)])
        off = off[np.isfinite(off) & (off > 0)]
        if off.size and np.all(np.isfinite(M)) and np.all(np.isfinite(rhs)):
            cap = 1e10 * float(np.median(off))
            for i in range(n):
                for j in range(n):
                    if i != j and M[i, j] < -cap:
                        M[i, i] += M[i, j] + cap
                        M[i, j] = -cap
            try:
                sol = np.linalg.solve(M, rhs)
                if np.all(np.isfinite(sol)):
                    return [0.0] + list(sol)
            except np.linalg.LinAlgError:
                pass
        self.RaiseUndefinedNodes(M)

    def RaiseUndefinedNodes(self, M):
        import numpy as np
        names = {}
        for c in self.Comp:
            for idx, nm in ((getattr(c, 'n1', 0), getattr(c, 'Nam1', '')), (getattr(c, 'n2', 0), getattr(c, 'Nam2', ''))):
                if idx:
                    names[idx] = str(nm).strip()
        bad_comps = [str(c.Name).strip() for c in self.Comp if not np.isfinite(getattr(c, 'Rd', 0.0))]
        diag = np.abs(np.diag(M))
        ref = float(np.median(diag[np.isfinite(diag) & (diag > 0)])) if np.any(np.isfinite(diag) & (diag > 0)) else 1.0
        weak = [i for i in range(M.shape[0]) if not np.isfinite(diag[i]) or diag[i] <= 1e-12 * ref]
        if not weak and np.all(np.isfinite(M)):
            try:
                sc = np.sqrt(np.where(diag > 0, diag, 1.0))
                Ms = M / sc[:, None] / sc[None, :]
                _, sv, vt = np.linalg.svd(Ms)
                if sv[-1] <= 1e-9 * sv[0]:
                    v = np.abs(vt[-1])
                    weak = [i for i in range(len(v)) if v[i] > 0.1 * v.max()]
            except Exception:
                weak = []
        weak_names = [names.get(i + 1, '?') for i in weak]
        hang = []
        wset = set(i + 1 for i in weak)
        for c in self.Comp:
            a1, a2 = getattr(c, 'n1', 0), getattr(c, 'n2', 0)
            if (a1 in wset) != (a2 in wset):
                hang.append(str(c.Name).strip())
        if not hang:
            for c in self.Comp:
                if getattr(c, 'n1', 0) in wset or getattr(c, 'n2', 0) in wset:
                    hang.append(str(c.Name).strip())
        if weak_names:
            msg = ("The pressure at " + ", ".join(weak_names) + " cannot be determined: "
                   + ("it hangs only on " if len(weak_names) == 1 else "they hang only on ")
                   + ", ".join(sorted(set(hang))) + ", which cannot fix its pressure here (e.g. a pump without suction line, or a check valve, "
                   "regulator or closed valve on a dead end). Connect the node to the rest of the network or remove this branch.")
        elif bad_comps:
            msg = ("No defined resistance for " + ", ".join(bad_comps)
                   + " in this configuration (no flow through it, e.g. on a dead end). Connect it into a flowing branch or remove it.")
        else:
            msg = ("The network equations have no unique solution - part of the network is not connected to a pressure source "
                   "or reservoir (S). Check the Model Check list for loose nodes and components.")
        raise Exception(msg)

    # ---------------------------------------------------------
    # Parameters
    # ---------------------------------------------------------

    def ReadParameters(self):
        """
        Parameters are already assigned by index3D.html
        before the solver is started.
        """
        return None


    # ---------------------------------------------------------
    # Connections
    # ---------------------------------------------------------

    def IsWire(self, head):
        """
        Original thesis schematic:
        I, W, F, T, V

        Browser GUI additionally uses:
        -
        """

        if not head:
            return False

        return str(head).upper() in {
            "I",
            "W",
            "F",
            "T",
            "V",
            "-"
        }
    # ---------------------------------------------------------
    # Component recognition
    # ---------------------------------------------------------

    def ComponentKind(self, componentName):
        """
        Case-insensitive recognition.

        Important for names such as:
        Rl_F
        Ucv1
        Upt1a
        Upm1
        etc.
        """

        name = str(componentName).upper()

        if name.startswith(KIND_RZ):
            return KIND_RZ

        if name.startswith(KIND_RK):
            return KIND_RK

        if name.startswith(KIND_RR):
            return KIND_RR

        if name.startswith(KIND_RL):
            return KIND_RL

        if name.startswith(KIND_UCP):
            return KIND_UCP

        if name.startswith(KIND_UPR):
            return KIND_UPR

        if name.startswith(KIND_UCV):
            return KIND_UCV

        if name.startswith(KIND_UPT):
            return KIND_UPT

        if name.startswith(KIND_UPM):
            return KIND_UPM

        if name.startswith(KIND_R):
            return KIND_R

        if name.startswith(KIND_P):
            return KIND_P

        if name.startswith(KIND_U):
            return KIND_U

        return ""


    # ---------------------------------------------------------
    # Component creation
    # ---------------------------------------------------------

    def AddComponent(
        self,
        cellText,
        rowIdx,
        colIdx
    ):
        """
        Component physics/parser:
        original Bachelorthesis.py

        Network connection search:
        web-compatible functions below
        """

        self.Ncomp += 1

        self.Comp.append(
            Component()
        )

        c = self.Comp[-1]


        self.ParseComponent(
            c,
            cellText,
            rowIdx,
            colIdx
        )


        # Bachelorthesis parser writes DPoc,
        # later calculations use Dpoc.
        if hasattr(c, "DPoc"):
            c.Dpoc = c.DPoc


        self.FindConnectedNodes(c)


    # ---------------------------------------------------------
    # Find connected nodes
    # ---------------------------------------------------------

    def FindConnectedNodes(self, c):

        slot = [0]

        foundNr = [False]

        startDir = self.StartDirection(
            c.orient
        )


        for offset in range(4):

            scanDir = (
                startDir +
                offset
            )

            if scanDir > 4:
                scanDir -= 4


            ii = (
                c.Row +
                self.RowStep(
                    scanDir
                )
            )

            jj = (
                c.Col +
                self.ColStep(
                    scanDir
                )
            )


            if not self.InGrid(
                ii,
                jj
            ):
                continue


            cell_content = str(
                self.Schematic[
                    ii - 1
                ][
                    jj - 1
                ]
            ).strip()


            if not cell_content:
                continue


            head = (
                cell_content[0]
            )


            # Node immediately next to component
            if self.IsNodeToken(
                head
            ):

                self.RegisterFoundNode(
                    c,
                    scanDir,
                    ii,
                    jj,
                    slot,
                    foundNr
                )


            # Connection line
            elif self.IsWire(
                head
            ):

                self.WalkConnectionUntilNode(
                    c,
                    scanDir,
                    ii,
                    jj,
                    slot,
                    foundNr
                )


            # Anything else is not considered
            # a connection in this direction.
            else:
                continue


            if slot[0] >= 2:
                break


        self.EnsureTwoConnectedNodes(
            c,
            slot[0]
        )


    # ---------------------------------------------------------
    # Walk along connection
    # ---------------------------------------------------------

    def WalkConnectionUntilNode(
        self,
        c,
        scanDir,
        iiStart,
        jjStart,
        slot,
        foundNr
    ):

        ii = iiStart
        jj = jjStart


        max_steps = (
            self.Nrow +
            self.Ncol +
            4
        )


        for _ in range(
            max_steps
        ):

            if not self.InGrid(
                ii,
                jj
            ):
                return


            cell_content = str(
                self.Schematic[
                    ii - 1
                ][
                    jj - 1
                ]
            ).strip()


            if not cell_content:
                return


            head = (
                cell_content[0]
            )


            if self.IsNodeToken(
                head
            ):

                self.RegisterFoundNode(
                    c,
                    scanDir,
                    ii,
                    jj,
                    slot,
                    foundNr
                )

                return


            if self.IsWire(
                head
            ):

                ii += self.RowStep(
                    scanDir
                )

                jj += self.ColStep(
                    scanDir
                )

                continue


            # Another unrelated spreadsheet
            # element was encountered.
            return


    # ---------------------------------------------------------
    # Register node
    # ---------------------------------------------------------

    def RegisterFoundNode(
        self,
        c,
        scanDir,
        ii,
        jj,
        slot,
        foundNr
    ):

        slot[0] += 1


        if slot[0] > 2:
            return


        if slot[0] == 1:

            c.orient = (
                self.OrientFromScan(
                    scanDir
                )
            )


        cell_content = str(
            self.Schematic[
                ii - 1
            ][
                jj - 1
            ]
        ).strip()


        # Robust against multiple spaces.
        parts = (
            cell_content.split()
        )


        self.AssignNode(
            c,
            slot[0],
            parts,
            ii,
            jj,
            foundNr
        )


    # ---------------------------------------------------------
    # Correct node parser
    # ---------------------------------------------------------

    def AssignNode(
        self,
        c,
        slot,
        t,
        ii,
        jj,
        foundNr
    ):
        """
        Correct interpretation:

        N01 -> 1
        N02 -> 2
        N09 -> 9
        N10 -> 10
        N17 -> 17
        N29 -> 29
        N36 -> 36

        Nr01 -> pressure node 1

        S -> ground
        """

        if not t:

            raise Exception(
                f"Empty node token at "
                f"row {ii}, column {jj}."
            )


        nm = (
            str(t[0]).strip()
        )


        hasZ = (
            len(t) >= 2
            and
            str(t[1]).strip() != ""
        )


        isGround = (
            nm.upper() == "S"
        )


        isNr = (
            nm.lower().startswith(
                "nr"
            )
        )


        z = 0.0

        nrP = 0.0

        idx = 0


        # -----------------------------------------------------
        # Ground
        # -----------------------------------------------------

        if isGround:

            idx = GROUND


            if hasZ:

                z = float(
                    t[1]
                )


        # -----------------------------------------------------
        # Pressure node NrXX
        # -----------------------------------------------------

        elif isNr:

            suffix = (
                nm[2:]
            )


            if not suffix.isdigit():

                raise Exception(
                    f"Invalid pressure node "
                    f"name '{nm}'. "
                    f"Expected Nr01, Nr02, ..."
                )


            idx = int(
                suffix
            )


            if hasZ:

                nrP = (
                    float(t[1])
                    *
                    PA_PER_BAR
                )


            if foundNr[0]:

                raise Exception(
                    "only a single total "
                    "pressure node 'Nrxx' "
                    "may be connected to a "
                    "pressure regulating "
                    "component."
                )


            foundNr[0] = True


        # -----------------------------------------------------
        # Normal node NXX
        # -----------------------------------------------------

        else:

            if not nm.upper().startswith(
                "N"
            ):

                raise Exception(
                    f"Invalid node name "
                    f"'{nm}'. "
                    f"Expected N01, N02, "
                    f"... or S."
                )


            # IMPORTANT:
            #
            # N29 -> nm[1:] -> "29"
            #
            # NOT nm[2:] -> "9"

            suffix = (
                nm[1:]
            )


            if not suffix.isdigit():

                raise Exception(
                    f"Invalid node name "
                    f"'{nm}'. "
                    f"Expected N01, N02, ..."
                )


            idx = int(
                suffix
            )


            if hasZ:

                z = float(
                    t[1]
                )


        # -----------------------------------------------------
        # Track highest node number
        # -----------------------------------------------------

        if idx > self.Max_Idx:

            self.Max_Idx = idx


        # -----------------------------------------------------
        # Assign side 1 / side 2
        # -----------------------------------------------------

        if slot == 1:

            c.Nam1 = nm

            c.n1 = idx

            c.Z1 = z

            c.NrP1 = nrP

            c.Ri1 = ii

            c.Cj1 = jj


        else:

            c.Nam2 = nm

            c.n2 = idx

            c.Z2 = z

            c.NrP2 = nrP

            c.Ri2 = ii

            c.Cj2 = jj


    # ---------------------------------------------------------
    # Solver
    # ---------------------------------------------------------

    def UpdatePtuCoupling(self):

        if not getattr(self, 'PtuRobust', False):
            return super().UpdatePtuCoupling()

        for c in self.Comp:
            if not self.IsPtuPump(c):
                continue
            m = c.PtuPartner
            if m is None:
                continue
            if getattr(self, 'PtuOff', False):
                c.Qsc = 0.0
                m.Rd = 1e15
                continue
            k = c.DispRatio * m.EtaV * c.EtaV
            Qa = abs(m.q)
            c.Qsc = Qa * k
            if self.Iiter <= 1:
                continue
            Qb = abs(c.q)
            if Qb < 1e-15:
                continue
            DPb = abs(c.Ptot1 - c.Ptot2)
            etaTot = m.EtaV * m.EtaHm * c.EtaV * c.EtaHm
            Rneu = m.Rd0 + (DPb / Qb) * k * k / etaTot
            if abs(Rneu - m.Rd) < 1e-6 * m.Rd:
                continue
            m.Rd = 0.1 * Rneu + 0.9 * m.Rd

    def PtuPairs(self):

        return [(c.PtuPartner, c) for c in self.Comp
                if self.IsPtuPump(c) and getattr(c, 'PtuPartner', None) is not None]

    def PtuCollapsed(self):

        if getattr(self, 'PtuOff', False):
            return False
        for m, b in self.PtuPairs():
            dpa = abs(m.Ptot1 - m.Ptot2)
            if dpa <= PA_PER_BAR:
                continue
            Qb = abs(b.q)
            if Qb <= 1e-30:
                if m.Rd > 1e6 * m.Rd0:
                    return True
                continue
            k = b.DispRatio * m.EtaV * b.EtaV
            etaTot = m.EtaV * m.EtaHm * b.EtaV * b.EtaHm
            Rexp = m.Rd0 + abs(b.Ptot1 - b.Ptot2) / Qb * k * k / etaTot
            if abs(m.Rd - Rexp) > 1e-3 * Rexp:
                return True
        return False

    def Converged(self):

        return self.DUres <= self.DUcrit

    def RunSolver(self):

        self.Notes = []
        self.PtuRobust = False
        super().RunSolver()

        pairs = self.PtuPairs()
        if pairs and not getattr(self, 'PtuOff', False) and (self.PtuCollapsed() or not self.Converged()):
            why = 'collapsed to the zero-power branch' if self.PtuCollapsed() else 'did not converge'
            first = (self.Iiter, self.DUres)
            try:
                self.PtuRobust = True
                self.BuildNetlist()
                self.DetermineNodeCount()
                self.CheckNodeElevations()
                ok = False
                total = 0
                for _ in range(40):
                    super().RunSolver()
                    total += self.Iiter
                    if not self.Converged():
                        break
                    if not self.PtuCollapsed():
                        ok = True
                        break
                self.Iiter = total
            except Exception:
                ok = False
            if ok:
                self.Notes.append('PTU coupling ' + why + ' with the standard update (iteration ' + str(first[0])
                                  + '); solved again with the secant form of the same power balance '
                                  + '(R_motor = R0 + (Δp_b/Q_b)·k²/η_tot, k = V_b/V_a·η_v,a·η_v,b) – same equations, stable iteration.')
            else:
                self.PtuRobust = False
                self.BuildNetlist()
                self.DetermineNodeCount()
                self.CheckNodeElevations()
                super().RunSolver()
                self.Notes.append('PTU coupling ' + why + ' and the stabilised iteration did not converge either – PTU results are not reliable.')

        self.liter = (
            self.Iiter
        )
