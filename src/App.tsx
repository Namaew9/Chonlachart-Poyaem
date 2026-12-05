import { useCallback, useEffect, useState } from 'react';
import { AuthView } from './components/AuthView';
import { HomeView } from './components/HomeView';
import { LearnView } from './components/LearnView';
import {
  LearnDetailModal,
  ProblemDetailModal,
  ShowcaseDetailModal,
  SubmitProblemModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { ProblemsView } from './components/ProblemsView';
import { ShowcaseView } from './components/ShowcaseView';
import { SubmitWorkView } from './components/SubmitWorkView';
import {
  INITIAL_LEARNING_MODULES,
  INITIAL_PROBLEMS,
  INITIAL_SHOWCASES,
  INITIAL_USERS,
  simpleHash,
} from './data/initialData';
import type {
  ProblemCategory,
  ProblemItem,
  SessionUser,
  ShowcaseItem,
  TabId,
  UserRecord,
  UserRole,
} from './types';
import {
  STORAGE_KEYS,
  safeStorageGet,
  safeStorageRemove,
  safeStorageSet,
} from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [users, setUsers] = useState<UserRecord[]>(() =>
    safeStorageGet<UserRecord[]>(STORAGE_KEYS.USERS_LIST, INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(() =>
    safeStorageGet<SessionUser | null>(STORAGE_KEYS.SESSION_USER, null)
  );
  const [problems, setProblems] = useState<ProblemItem[]>(() =>
    safeStorageGet<ProblemItem[]>(STORAGE_KEYS.PROBLEMS, INITIAL_PROBLEMS)
  );
  const [showcases, setShowcases] = useState<ShowcaseItem[]>(() =>
    safeStorageGet<ShowcaseItem[]>(STORAGE_KEYS.SHOWCASES, INITIAL_SHOWCASES)
  );
  const [completedSteps, setCompletedSteps] = useState<Record<number, number[]>>(() =>
    safeStorageGet<Record<number, number[]>>(STORAGE_KEYS.LEARN_PROGRESS, {})
  );
  const [acceptedByUsers, setAcceptedByUsers] = useState<Record<string, number[]>>(() =>
    safeStorageGet<Record<string, number[]>>(STORAGE_KEYS.ACCEPTED_CHALLENGES, {})
  );

  const [pendingSubmitProblemId, setPendingSubmitProblemId] = useState<number | null>(null);
  const [pendingAfterLogin, setPendingAfterLogin] = useState<
    | { type: 'submit-work' }
    | { type: 'accept-challenge'; problemId: number }
    | null
  >(null);

  // Modal states
  const [activeProblemId, setActiveProblemId] = useState<number | null>(null);
  const [activeLearnId, setActiveLearnId] = useState<number | null>(null);
  const [activeShowcaseId, setActiveShowcaseId] = useState<number | null>(null);
  const [isSubmitProblemOpen, setIsSubmitProblemOpen] = useState(false);

  // Toast notification state
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  // Persist domain collections
  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.PROBLEMS, problems);
  }, [problems]);

  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.SHOWCASES, showcases);
  }, [showcases]);

  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.LEARN_PROGRESS, completedSteps);
  }, [completedSteps]);

  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.ACCEPTED_CHALLENGES, acceptedByUsers);
  }, [acceptedByUsers]);

  const switchTab = useCallback((tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openSubmitWork = useCallback(
    (preselectProblemId: number | null = null) => {
      if (!currentUser) {
        setPendingSubmitProblemId(preselectProblemId);
        setPendingAfterLogin({ type: 'submit-work' });
        switchTab('login');
        showToast('กรุณาเข้าสู่ระบบด้วย E-mail ก่อนส่งผลงานนักเรียน');
        return;
      }
      setPendingSubmitProblemId(preselectProblemId);
      switchTab('submit-work');
    },
    [currentUser, showToast, switchTab]
  );

  const toggleChallengeForUser = useCallback(
    (problemId: number, user: SessionUser) => {
      const userKey = user.email.toLowerCase();
      const currentAccepted = acceptedByUsers[userKey] || [];
      const alreadyAccepted = currentAccepted.includes(problemId);
      const target = problems.find((p) => p.id === problemId);

      setAcceptedByUsers((prev) => {
        const list = prev[userKey] || [];
        return {
          ...prev,
          [userKey]: alreadyAccepted
            ? list.filter((id) => id !== problemId)
            : [...list, problemId],
        };
      });

      setProblems((prev) =>
        prev.map((p) => {
          if (p.id !== problemId) return p;
          if (alreadyAccepted) {
            const nextCount = Math.max(0, p.challengeCount - 1);
            return {
              ...p,
              challengeCount: nextCount,
              status: p.status === 'progress' && nextCount === 0 ? 'open' : p.status,
            };
          }
          return {
            ...p,
            challengeCount: p.challengeCount + 1,
            status: p.status === 'open' ? 'progress' : p.status,
          };
        })
      );

      if (target) {
        showToast(
          alreadyAccepted
            ? `ยกเลิกการรับโจทย์ "${target.title}" แล้ว`
            : `"${user.name}" รับโจทย์ "${target.title}" สำเร็จ`
        );
      }
    },
    [acceptedByUsers, problems, showToast]
  );

  const completePendingAfterLogin = (session: SessionUser, welcomeMsg: string) => {
    if (pendingAfterLogin?.type === 'submit-work') {
      setPendingAfterLogin(null);
      showToast(welcomeMsg);
      switchTab('submit-work');
      return;
    }
    if (pendingAfterLogin?.type === 'accept-challenge') {
      const problemId = pendingAfterLogin.problemId;
      setPendingAfterLogin(null);
      switchTab('problems');
      const userKey = session.email.toLowerCase();
      const alreadyAccepted = (acceptedByUsers[userKey] || []).includes(problemId);
      if (!alreadyAccepted) {
        toggleChallengeForUser(problemId, session);
      } else {
        showToast(welcomeMsg);
      }
      return;
    }
    showToast(welcomeMsg);
    switchTab('home');
  };

  const handleLogin = (
    emailInput: string,
    passwordInput: string,
    remember: boolean
  ): string | null => {
    const email = emailInput.trim().toLowerCase();
    const hash = simpleHash(passwordInput);
    const found = users.find(
      (u) => u.email.toLowerCase() === email && u.passwordHash === hash
    );

    if (!found) {
      return 'อีเมลหรือรหัสผ่านไม่ถูกต้อง (สามารถกดปุ่มทดลองเข้าสู่ระบบด่วนทางด้านซ้ายได้)';
    }

    const session: SessionUser = {
      email: found.email,
      name: found.name,
      role: found.role,
    };
    setCurrentUser(session);
    if (remember) {
      safeStorageSet(STORAGE_KEYS.SESSION_USER, session);
    } else {
      safeStorageRemove(STORAGE_KEYS.SESSION_USER);
    }

    completePendingAfterLogin(
      session,
      `ยินดีต้อนรับ "${session.name}" เข้าสู่ PHICHAI INNO-LAB`
    );
    return null;
  };

  const handleRegister = ({
    name,
    role,
    email,
    password,
    confirmPassword,
  }: {
    name: string;
    role: UserRole;
    email: string;
    password: string;
    confirmPassword: string;
  }): string | null => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();

    if (password !== confirmPassword) {
      return 'รหัสผ่านทั้งสองช่องไม่ตรงกัน';
    }
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return 'อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบ';
    }

    const newUser: UserRecord = {
      email: cleanEmail,
      passwordHash: simpleHash(password),
      name: cleanName,
      role,
    };
    const nextUsers = [...users, newUser];
    setUsers(nextUsers);
    safeStorageSet(STORAGE_KEYS.USERS_LIST, nextUsers);

    const session: SessionUser = {
      email: cleanEmail,
      name: cleanName,
      role,
    };
    setCurrentUser(session);
    safeStorageSet(STORAGE_KEYS.SESSION_USER, session);

    completePendingAfterLogin(
      session,
      `สมัครสมาชิกสำเร็จ ยินดีต้อนรับ "${cleanName}"`
    );
    return null;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPendingAfterLogin(null);
    safeStorageRemove(STORAGE_KEYS.SESSION_USER);
    switchTab('home');
    showToast('ออกจากระบบเรียบร้อยแล้ว');
  };

  const handleAcceptChallenge = (problemId: number) => {
    if (!currentUser) {
      setActiveProblemId(null);
      setPendingAfterLogin({ type: 'accept-challenge', problemId });
      switchTab('login');
      showToast('กรุณาเข้าสู่ระบบด้วย E-mail ก่อนกดรับโจทย์');
      return;
    }
    toggleChallengeForUser(problemId, currentUser);
    setActiveProblemId(null);
  };

  const handleCreateProblem = (data: {
    title: string;
    category: ProblemCategory;
    location: string;
    desc: string;
  }) => {
    const reporter = currentUser
      ? `${currentUser.name} (${currentUser.email})`
      : 'คนในชุมชนและโรงเรียน';
    const newProblem: ProblemItem = {
      id: Date.now(),
      title: data.title,
      category: data.category,
      location: data.location,
      desc: data.desc,
      status: 'open',
      urgency: 'ใหม่',
      affected: reporter,
      recommendedLearnId: 1,
      challengeCount: 0,
    };

    setProblems((prev) => [newProblem, ...prev]);
    setIsSubmitProblemOpen(false);
    switchTab('problems');
    showToast('เพิ่มปัญหาชุมชนเข้าสู่ระบบเรียบร้อย');
  };

  const handleCreateShowcase = (item: Omit<ShowcaseItem, 'id' | 'likes'>) => {
    const newShowcase: ShowcaseItem = {
      ...item,
      id: Date.now(),
      likes: 0,
    };
    setShowcases((prev) => [newShowcase, ...prev]);

    if (item.problemId > 0) {
      setProblems((prev) =>
        prev.map((p) => (p.id === item.problemId ? { ...p, status: 'solved' } : p))
      );
    }

    setPendingSubmitProblemId(null);
    switchTab('showcase');
    showToast('ส่งผลงานขึ้นหอแสดง PHICHAI INNO-LAB เรียบร้อย');
  };

  const handleLikeShowcase = (showcaseId: number) => {
    const target = showcases.find((s) => s.id === showcaseId);
    setShowcases((prev) =>
      prev.map((s) => (s.id === showcaseId ? { ...s, likes: s.likes + 1 } : s))
    );
    if (target) {
      showToast(`ส่งกำลังใจให้ "${target.team}" แล้ว`);
    }
  };

  const handleToggleLearnStep = (moduleId: number, stepIndex: number) => {
    setCompletedSteps((prev) => {
      const currentList = prev[moduleId] || [];
      const exists = currentList.includes(stepIndex);
      const updatedList = exists
        ? currentList.filter((i) => i !== stepIndex)
        : [...currentList, stepIndex];
      return { ...prev, [moduleId]: updatedList };
    });
  };

  const activeProblem =
    activeProblemId !== null
      ? problems.find((p) => p.id === activeProblemId) || null
      : null;

  const activeLesson =
    activeLearnId !== null
      ? INITIAL_LEARNING_MODULES.find((m) => m.id === activeLearnId) || null
      : null;

  const activeShowcase =
    activeShowcaseId !== null
      ? showcases.find((s) => s.id === activeShowcaseId) || null
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        currentUser={currentUser}
        onSwitchTab={switchTab}
        onOpenSubmitWork={() => openSubmitWork(null)}
        onOpenSubmitProblem={() => setIsSubmitProblemOpen(true)}
        onLogout={handleLogout}
      />

      <main className="mx-auto w-full max-w-7xl flex-grow px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {activeTab === 'home' && (
          <HomeView
            problemsCount={problems.length}
            showcasesCount={showcases.length}
            lessonsCount={INITIAL_LEARNING_MODULES.length}
            featuredShowcases={showcases}
            onSwitchTab={switchTab}
            onOpenSubmitWork={() => openSubmitWork(null)}
            onOpenShowcaseDetail={(id) => {
              switchTab('showcase');
              setActiveShowcaseId(id);
            }}
          />
        )}

        {activeTab === 'problems' && (
          <ProblemsView
            problems={problems}
            onOpenProblemDetail={(id) => setActiveProblemId(id)}
            onOpenSubmitProblemModal={() => setIsSubmitProblemOpen(true)}
          />
        )}

        {activeTab === 'learn' && (
          <LearnView
            modules={INITIAL_LEARNING_MODULES}
            completedSteps={completedSteps}
            onOpenLearnDetail={(id) => setActiveLearnId(id)}
          />
        )}

        {activeTab === 'showcase' && (
          <ShowcaseView
            showcases={showcases}
            onOpenSubmitWork={() => openSubmitWork(null)}
            onOpenShowcaseDetail={(id) => setActiveShowcaseId(id)}
            onLikeShowcase={handleLikeShowcase}
          />
        )}

        {activeTab === 'submit-work' && (
          <SubmitWorkView
            problems={problems}
            currentUser={currentUser}
            preselectProblemId={pendingSubmitProblemId}
            onBack={() => switchTab('showcase')}
            onSubmitShowcase={handleCreateShowcase}
          />
        )}

        {activeTab === 'login' && (
          <AuthView
            onLogin={handleLogin}
            onRegister={handleRegister}
            onShowToast={showToast}
          />
        )}
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold text-slate-800">
              PHICHAI INNO-LAB — แพลตฟอร์มการเรียนรู้เพื่อพัฒนานักประดิษฐ์รุ่นเยาว์
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              developer by amonnada warisson
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={() => switchTab('problems')}
              className="hover:text-slate-900"
            >
              ปัญหาชุมชน
            </button>
            <button
              type="button"
              onClick={() => switchTab('learn')}
              className="hover:text-slate-900"
            >
              แหล่งเรียนรู้
            </button>
            <button
              type="button"
              onClick={() => switchTab('showcase')}
              className="hover:text-slate-900"
            >
              ผลงานนักเรียน
            </button>
            <button
              type="button"
              onClick={() => setIsSubmitProblemOpen(true)}
              className="text-orange-600 hover:text-orange-700"
            >
              แจ้งปัญหาใหม่
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {activeProblem && (
        <ProblemDetailModal
          problem={activeProblem}
          hasAccepted={
            currentUser
              ? (acceptedByUsers[currentUser.email.toLowerCase()] || []).includes(
                  activeProblem.id
                )
              : false
          }
          recommendedLesson={
            INITIAL_LEARNING_MODULES.find(
              (l) => l.id === activeProblem.recommendedLearnId
            ) || INITIAL_LEARNING_MODULES[0]
          }
          relatedShowcase={showcases.find((s) => s.problemId === activeProblem.id)}
          onClose={() => setActiveProblemId(null)}
          onOpenLesson={(lessonId) => {
            setActiveProblemId(null);
            switchTab('learn');
            setActiveLearnId(lessonId);
          }}
          onOpenShowcase={(showcaseId) => {
            setActiveProblemId(null);
            switchTab('showcase');
            setActiveShowcaseId(showcaseId);
          }}
          onAcceptChallenge={handleAcceptChallenge}
          onSubmitForProblem={(problemId) => {
            setActiveProblemId(null);
            openSubmitWork(problemId);
          }}
        />
      )}

      {activeLesson && (
        <LearnDetailModal
          module={activeLesson}
          completedStepIndices={completedSteps[activeLesson.id] || []}
          onToggleStep={handleToggleLearnStep}
          onClose={() => setActiveLearnId(null)}
        />
      )}

      {activeShowcase && (
        <ShowcaseDetailModal
          showcase={activeShowcase}
          onClose={() => setActiveShowcaseId(null)}
          onOpenProblem={(problemId) => {
            setActiveShowcaseId(null);
            switchTab('problems');
            setActiveProblemId(problemId);
          }}
          onLike={handleLikeShowcase}
        />
      )}

      {isSubmitProblemOpen && (
        <SubmitProblemModal
          onClose={() => setIsSubmitProblemOpen(false)}
          onSubmit={handleCreateProblem}
        />
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-xl"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
