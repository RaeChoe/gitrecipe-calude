import React, { useState, useEffect, useRef } from "react";
import {
  Search, Bell, User, Heart, Bookmark, Star, MessageCircle, ChevronRight,
  ChevronLeft, Sparkles, X, Plus, Minus, ShoppingCart, Calendar, Home as HomeIcon,
  Compass, ChefHat, Menu, Clock, Flame, Camera, Check, Share2, ListChecks,
  Wand2, RefreshCw, ThumbsUp, SlidersHorizontal, Grid3x3, Rows3, LayoutGrid
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Tokens                                                             */
/* ------------------------------------------------------------------ */
const C = {
  primary: "#F26B3A",
  primaryDark: "#D94F27",
  cream: "#FFF8EE",
  beige: "#F3E9D7",
  brown: "#40291F",
  green: "#6F8F5B",
  ai: "#B79CED",
  white: "#FFFFFF",
  gray: "#767676",
  lightGray: "#F5F5F3",
};

const GLOBAL_CSS = `
  * { box-sizing: border-box; }
  .gr-app {
    font-family: 'Pretendard', 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;
    background: ${C.cream};
    color: ${C.brown};
    min-height: 100vh;
    padding-bottom: 64px;
    position: relative;
  }
  .gr-display { font-family: 'Noto Serif KR', Georgia, serif; }
  .gr-app button { font-family: inherit; cursor: pointer; }
  .gr-app input, .gr-app textarea, .gr-app select { font-family: inherit; }
  .gr-app a { text-decoration: none; color: inherit; }
  .gr-scrollbar-none::-webkit-scrollbar { display: none; }
  .gr-scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }

  .gr-btn-primary {
    background: ${C.primary}; color: #fff; border: none; border-radius: 999px;
    padding: 12px 24px; font-weight: 700; font-size: 14px;
    display: inline-flex; align-items: center; gap: 6px;
    transition: background .15s ease, transform .1s ease;
  }
  .gr-btn-primary:hover { background: ${C.primaryDark}; }
  .gr-btn-primary:active { transform: scale(0.97); }
  .gr-btn-secondary {
    background: #fff; color: ${C.brown}; border: 1.5px solid ${C.beige}; border-radius: 999px;
    padding: 12px 24px; font-weight: 700; font-size: 14px;
    display: inline-flex; align-items: center; gap: 6px;
    transition: border-color .15s ease, background .15s ease;
  }
  .gr-btn-secondary:hover { border-color: ${C.primary}; background: ${C.cream}; }
  .gr-btn-ai {
    background: ${C.ai}; color: #fff; border: none; border-radius: 999px;
    padding: 12px 22px; font-weight: 700; font-size: 14px;
    display: inline-flex; align-items: center; gap: 6px;
  }

  .gr-chip {
    border: 1.5px solid ${C.beige}; background: #fff; color: ${C.brown};
    border-radius: 999px; padding: 8px 16px; font-size: 13px; font-weight: 600;
    white-space: nowrap; transition: all .15s ease;
  }
  .gr-chip.active { background: ${C.primary}; border-color: ${C.primary}; color: #fff; }

  .gr-card {
    background: #fff; border-radius: 20px; overflow: hidden;
    box-shadow: 0 2px 14px rgba(64,41,31,0.06);
    border: 1px solid ${C.lightGray};
    transition: box-shadow .2s ease, transform .2s ease;
  }
  .gr-card:hover { box-shadow: 0 10px 30px rgba(64,41,31,0.12); transform: translateY(-2px); }
  .gr-card .gr-thumb-wrap { overflow: hidden; position: relative; }
  .gr-card .gr-thumb-wrap img, .gr-card .gr-thumb-wrap .gr-thumb {
    transition: transform .4s ease;
  }
  .gr-card:hover .gr-thumb-wrap img,
  .gr-card:hover .gr-thumb-wrap .gr-thumb { transform: scale(1.06); }

  .gr-input {
    border: 1.5px solid ${C.beige}; border-radius: 14px; padding: 12px 16px;
    font-size: 14px; background: #fff; color: ${C.brown}; width: 100%; outline: none;
  }
  .gr-input:focus { border-color: ${C.primary}; }

  .gr-fade-in { animation: grFadeIn .35s ease both; }
  @keyframes grFadeIn { from { opacity:0; transform: translateY(6px);} to {opacity:1; transform:none;} }

  .gr-skeleton {
    background: linear-gradient(90deg, ${C.lightGray} 25%, #ececea 37%, ${C.lightGray} 63%);
    background-size: 400% 100%;
    animation: grShimmer 1.4s ease infinite;
  }
  @keyframes grShimmer { 0% { background-position: 100% 50%; } 100% { background-position: 0 50%; } }

  .gr-toast {
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: ${C.brown}; color: #fff; padding: 12px 20px; border-radius: 999px;
    font-size: 13px; font-weight: 600; z-index: 200; box-shadow: 0 8px 24px rgba(0,0,0,.2);
    animation: grToastIn .25s ease both;
  }
  @keyframes grToastIn { from { opacity: 0; transform: translate(-50%,10px);} to { opacity:1; transform: translate(-50%,0);} }

  .gr-heart-pop { animation: grHeartPop .35s ease; }
  @keyframes grHeartPop { 0% { transform: scale(1);} 40% { transform: scale(1.35);} 100% { transform: scale(1);} }

  @media (max-width: 860px) {
    .gr-hide-mobile { display: none !important; }
  }
  @media (min-width: 861px) {
    .gr-hide-desktop { display: none !important; }
  }
`;

/* ------------------------------------------------------------------ */
/*  Sample data                                                        */
/* ------------------------------------------------------------------ */
const THUMB_STYLES = [
  { g: "linear-gradient(135deg,#F8C471,#F26B3A)", e: "🍝" },
  { g: "linear-gradient(135deg,#F3E9D7,#D9A441)", e: "🍚" },
  { g: "linear-gradient(135deg,#C9DBB2,#6F8F5B)", e: "🥗" },
  { g: "linear-gradient(135deg,#F2C6A0,#D94F27)", e: "🧀" },
  { g: "linear-gradient(135deg,#FBD9B5,#E8985B)", e: "🐟" },
  { g: "linear-gradient(135deg,#D8B4A0,#7A4B32)", e: "🍫" },
];

const RECIPES = [
  { id: 1, title: "매콤 크림 닭갈비 파스타", category: "양식", author: "요리하는정원", time: "25분", difficulty: "쉬움", rating: 4.8, likes: 1248, comments: 86, ai: true, thumb: THUMB_STYLES[0] },
  { id: 2, title: "반숙 계란을 올린 간장 버터밥", category: "간편식", author: "오늘의한끼", time: "10분", difficulty: "매우 쉬움", rating: 4.7, likes: 932, comments: 54, ai: false, thumb: THUMB_STYLES[1] },
  { id: 3, title: "냉장고 채소로 만드는 두부 덮밥", category: "다이어트", author: "초록식탁", time: "20분", difficulty: "쉬움", rating: 4.9, likes: 1520, comments: 112, ai: true, thumb: THUMB_STYLES[2] },
  { id: 4, title: "바삭한 김치 치즈전", category: "한식", author: "자취요리왕", time: "15분", difficulty: "쉬움", rating: 4.6, likes: 764, comments: 41, ai: false, thumb: THUMB_STYLES[3] },
  { id: 5, title: "레몬 버터 연어 스테이크", category: "양식", author: "주말의셰프", time: "30분", difficulty: "보통", rating: 4.9, likes: 2043, comments: 158, ai: false, thumb: THUMB_STYLES[4] },
  { id: 6, title: "꾸덕한 초코 바나나 오트밀", category: "디저트", author: "달콤한아침", time: "10분", difficulty: "매우 쉬움", rating: 4.8, likes: 1103, comments: 73, ai: true, thumb: THUMB_STYLES[5] },
];

const CATEGORIES = ["전체", "한식", "양식", "중식", "일식", "디저트", "간편식", "다이어트", "야식"];
const QUICK_TAGS = ["15분 요리", "자취 요리", "냉장고 털기", "다이어트", "아이 반찬"];
const FRIDGE_TAGS = ["계란", "양파", "대파", "김치", "두부", "닭가슴살"];

const WEEK = [
  { day: "월", meal: "아침", title: "반숙 계란 간장 버터밥", thumb: THUMB_STYLES[1] },
  { day: "화", meal: "점심", title: "매콤 크림 닭갈비 파스타", thumb: THUMB_STYLES[0] },
  { day: "수", meal: "저녁", title: "두부 채소 덮밥", thumb: THUMB_STYLES[2] },
  { day: "목", meal: "점심", title: "김치 치즈전", thumb: THUMB_STYLES[3] },
  { day: "금", meal: "저녁", title: "레몬 버터 연어 스테이크", thumb: THUMB_STYLES[4] },
  { day: "토", meal: "간식", title: "초코 바나나 오트밀", thumb: THUMB_STYLES[5] },
  { day: "일", meal: "저녁", title: "직접 정하기", thumb: null },
];

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */
function Thumb({ style, className = "", children }) {
  return (
    <div className={`gr-thumb ${className}`} style={{ background: style.g, display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", fontSize: 44 }}>
      {children || style.e}
    </div>
  );
}

function AiBadge({ small }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      background: "rgba(183,156,237,0.15)", color: C.ai, border: `1px solid ${C.ai}`,
      borderRadius: 999, padding: small ? "2px 8px" : "4px 10px", fontSize: small ? 10 : 11, fontWeight: 700,
    }}>
      <Sparkles size={small ? 10 : 12} /> AI 생성
    </span>
  );
}

function Rating({ value }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 13, fontWeight: 700, color: C.brown }}>
      <Star size={13} fill={C.primary} color={C.primary} /> {value}
    </span>
  );
}

function RecipeCard({ recipe, onOpen, variant = "grid" }) {
  const [fav, setFav] = useState(false);
  const [pop, setPop] = useState(false);
  const toggleFav = (e) => {
    e.stopPropagation();
    setFav((f) => !f);
    setPop(true);
    setTimeout(() => setPop(false), 350);
  };
  return (
    <div className="gr-card gr-fade-in" onClick={() => onOpen(recipe)} style={{ cursor: "pointer" }}>
      <div className="gr-thumb-wrap" style={{ aspectRatio: variant === "tall" ? "3/4" : "4/3", position: "relative" }}>
        <Thumb style={recipe.thumb} />
        <button onClick={toggleFav} style={{
          position: "absolute", top: 10, right: 10, width: 32, height: 32, borderRadius: "50%",
          background: "rgba(255,255,255,0.92)", border: "none", display: "flex", alignItems: "center", justifyContent: "center",
        }} aria-label="즐겨찾기">
          <Heart size={16} className={pop ? "gr-heart-pop" : ""} fill={fav ? C.primary : "none"} color={fav ? C.primary : C.brown} />
        </button>
        {recipe.ai && (
          <div style={{ position: "absolute", bottom: 10, left: 10 }}><AiBadge small /></div>
        )}
        <div style={{ position: "absolute", top: 10, left: 10, background: "rgba(64,41,31,0.55)", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999 }}>
          {recipe.category}
        </div>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, lineHeight: 1.35 }}>{recipe.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.gray, marginBottom: 8 }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: C.beige, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>👤</div>
          {recipe.author}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: C.gray }}>
          <span style={{ display: "flex", gap: 10 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><Clock size={12} />{recipe.time}</span>
            <span>{recipe.difficulty}</span>
          </span>
          <Rating value={recipe.rating} />
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 12, color: C.gray }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><Heart size={12} />{recipe.likes.toLocaleString()}</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><MessageCircle size={12} />{recipe.comments}</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Header + nav                                                       */
/* ------------------------------------------------------------------ */
function Header({ page, setPage, loggedIn }) {
  const nav = [
    { key: "home", label: "홈" },
    { key: "list", label: "레시피 둘러보기" },
    { key: "ai", label: "AI 레시피" },
    { key: "meal", label: "주간 식단" },
    { key: "community", label: "커뮤니티" },
  ];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100, background: "rgba(255,248,238,0.92)", backdropFilter: "blur(8px)",
      borderBottom: `1px solid ${C.beige}`,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
        <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            <ChefHat size={18} />
          </div>
          <span className="gr-display" style={{ fontWeight: 700, fontSize: 19, color: C.brown }}>깃깔나는 레시피</span>
        </div>

        <nav className="gr-hide-mobile" style={{ display: "flex", gap: 26, fontSize: 14, fontWeight: 600, color: C.brown, flex: 1, justifyContent: "center" }}>
          {nav.map((n) => (
            <span key={n.key} onClick={() => setPage(n.key)} style={{ cursor: "pointer", color: page === n.key ? C.primary : C.brown, position: "relative", paddingBottom: 4, borderBottom: page === n.key ? `2px solid ${C.primary}` : "2px solid transparent" }}>
              {n.label}
            </span>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
          <Search size={19} className="gr-hide-mobile" style={{ cursor: "pointer" }} onClick={() => setPage("list")} />
          <Bell size={19} className="gr-hide-mobile" style={{ cursor: "pointer" }} />
          {loggedIn ? (
            <div onClick={() => setPage("mypage")} style={{ width: 30, height: 30, borderRadius: "50%", background: C.beige, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <User size={15} color={C.brown} />
            </div>
          ) : (
            <div className="gr-hide-mobile" style={{ display: "flex", gap: 10, fontSize: 13, fontWeight: 700 }}>
              <span onClick={() => setPage("auth")} style={{ cursor: "pointer" }}>로그인</span>
              <span onClick={() => setPage("auth")} style={{ cursor: "pointer", color: C.primary }}>회원가입</span>
            </div>
          )}
          <button className="gr-btn-primary gr-hide-mobile" onClick={() => setPage("write")}>레시피 등록하기</button>
          <Menu size={22} className="gr-hide-desktop" />
        </div>
      </div>
    </header>
  );
}

function BottomNav({ page, setPage }) {
  const items = [
    { key: "home", label: "홈", icon: HomeIcon },
    { key: "list", label: "둘러보기", icon: Compass },
    { key: "ai", label: "AI 추천", icon: Sparkles },
    { key: "meal", label: "식단", icon: Calendar },
    { key: "mypage", label: "마이", icon: User },
  ];
  return (
    <div className="gr-hide-desktop" style={{
      position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: `1px solid ${C.beige}`,
      display: "flex", justifyContent: "space-around", padding: "8px 4px calc(env(safe-area-inset-bottom,0px) + 6px)", zIndex: 150,
    }}>
      {items.map(({ key, label, icon: Icon }) => (
        <div key={key} onClick={() => setPage(key)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: page === key ? C.primary : C.gray, minWidth: 44, minHeight: 44, justifyContent: "center" }}>
          <Icon size={20} />
          <span style={{ fontSize: 10, fontWeight: 700 }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating AI panel                                                  */
/* ------------------------------------------------------------------ */
function FloatingAI({ setPage, toast }) {
  const [open, setOpen] = useState(false);
  const quick = ["남은 재료로 추천해줘", "이 레시피를 더 간단하게 만들어줘", "대체 재료를 알려줘", "15분 요리를 추천해줘", "이번 주 식단을 만들어줘"];
  const [msgs, setMsgs] = useState([]);
  const ask = (q) => {
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "ai", recipe: RECIPES[Math.floor(Math.random() * RECIPES.length)] }]);
    }, 500);
  };
  return (
    <>
      <button onClick={() => setOpen((o) => !o)} style={{
        position: "fixed", right: 20, bottom: 84, zIndex: 160, width: 56, height: 56, borderRadius: "50%",
        background: `linear-gradient(135deg, ${C.ai}, ${C.primary})`, color: "#fff", border: "none",
        boxShadow: "0 10px 24px rgba(183,156,237,0.45)", display: "flex", alignItems: "center", justifyContent: "center",
      }} aria-label="AI 도우미 열기">
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>

      {open && (
        <div className="gr-fade-in" style={{
          position: "fixed", right: 16, bottom: 150, zIndex: 160, width: 320, maxWidth: "calc(100vw - 32px)",
          background: "#fff", borderRadius: 20, boxShadow: "0 20px 50px rgba(64,41,31,0.25)", overflow: "hidden",
          border: `1px solid ${C.beige}`, maxHeight: "60vh", display: "flex", flexDirection: "column",
        }}>
          <div style={{ background: C.beige, padding: "14px 16px", fontWeight: 700, fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
            <Sparkles size={15} color={C.primary} /> 오늘은 어떤 요리가 필요하세요?
          </div>
          <div className="gr-scrollbar-none" style={{ padding: 14, overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
            {msgs.length === 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {quick.map((q) => (
                  <button key={q} onClick={() => ask(q)} className="gr-chip" style={{ fontSize: 12, padding: "8px 12px" }}>{q}</button>
                ))}
              </div>
            )}
            {msgs.map((m, i) => m.role === "user" ? (
              <div key={i} style={{ alignSelf: "flex-end", background: C.primary, color: "#fff", padding: "8px 14px", borderRadius: "14px 14px 4px 14px", fontSize: 13, maxWidth: "85%" }}>{m.text}</div>
            ) : (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", border: `1px solid ${C.lightGray}`, borderRadius: 14, padding: 8 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, overflow: "hidden", flexShrink: 0 }}><Thumb style={m.recipe.thumb} /></div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.recipe.title}</div>
                  <div style={{ fontSize: 11, color: C.gray }}>{m.recipe.time} · {m.recipe.difficulty}</div>
                </div>
                <ChevronRight size={16} color={C.gray} />
              </div>
            ))}
          </div>
          <div style={{ padding: 10, borderTop: `1px solid ${C.lightGray}`, display: "flex", gap: 8 }}>
            <input className="gr-input" placeholder="예: 냉장고에 계란과 대파가 있어요" style={{ fontSize: 13, padding: "10px 12px" }} />
            <button className="gr-btn-ai" style={{ padding: "10px 14px" }}><Sparkles size={15} /></button>
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Home page                                                          */
/* ------------------------------------------------------------------ */
function Home({ setPage, openRecipe, toast }) {
  const [cat, setCat] = useState("전체");
  const shown = cat === "전체" ? RECIPES : RECIPES.filter((r) => r.category === cat);

  return (
    <div>
      {/* Hero */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <h1 className="gr-display" style={{ fontSize: 44, lineHeight: 1.25, fontWeight: 700, color: C.brown, margin: 0 }}>
            오늘의 생각을<br />맛있는 레시피로
          </h1>
          <p style={{ fontSize: 16, color: C.gray, marginTop: 16, lineHeight: 1.6 }}>
            남은 재료나 떠오른 메뉴를 입력하면<br />AI가 나만의 레시피와 완성 이미지를 만들어드려요.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button className="gr-btn-ai" onClick={() => setPage("ai")}><Sparkles size={16} /> AI로 레시피 만들기</button>
            <button className="gr-btn-secondary" onClick={() => setPage("list")}>인기 레시피 둘러보기</button>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ borderRadius: 24, overflow: "hidden", aspectRatio: "4/3", boxShadow: "0 20px 50px rgba(64,41,31,0.15)" }}>
            <Thumb style={THUMB_STYLES[0]} className="" >
              <span style={{ fontSize: 90 }}>🍝</span>
            </Thumb>
          </div>
          <div style={{
            position: "absolute", left: -20, bottom: -30, width: 260, background: "#fff", borderRadius: 20,
            boxShadow: "0 16px 40px rgba(64,41,31,0.2)", padding: 16, border: `1px solid ${C.beige}`,
          }} className="gr-hide-mobile">
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: C.ai, marginBottom: 8 }}>
              <Sparkles size={13} /> AI 레시피 추천
            </div>
            <div style={{ fontSize: 13, color: C.brown, lineHeight: 1.5, marginBottom: 10 }}>
              냉장고에 닭가슴살, 양파, 계란이 있어요.<br />매콤하고 간단한 메뉴를 추천해줘.
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {QUICK_TAGS.map((t) => <span key={t} className="gr-chip" style={{ fontSize: 11, padding: "5px 10px" }}>{t}</span>)}
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: 40 }} className="gr-hide-mobile" />

      {/* Today */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
        <h2 className="gr-display" style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>오늘 뭐 먹지?</h2>
        <p style={{ color: C.gray, fontSize: 14, marginTop: 6 }}>지금 가장 인기 있는 레시피를 만나보세요.</p>

        <div className="gr-scrollbar-none" style={{ display: "flex", gap: 8, overflowX: "auto", margin: "18px 0 22px" }}>
          {CATEGORIES.map((c) => (
            <button key={c} className={`gr-chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 20 }}>
          {shown.map((r) => <RecipeCard key={r.id} recipe={r} onOpen={openRecipe} />)}
        </div>
      </section>

      {/* Editorial */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
        <h2 className="gr-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 18 }}>에디터 추천</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }}>
          <div className="gr-card" style={{ cursor: "pointer" }} onClick={() => setPage("list")}>
            <div style={{ aspectRatio: "16/10" }}><Thumb style={THUMB_STYLES[2]}><span style={{ fontSize: 70 }}>🍲</span></Thumb></div>
            <div style={{ padding: 20 }}>
              <div style={{ fontSize: 12, color: C.green, fontWeight: 700, marginBottom: 6 }}>이번 주 특집</div>
              <div className="gr-display" style={{ fontSize: 20, fontWeight: 700 }}>비 오는 날 생각나는 따뜻한 국물 요리</div>
            </div>
          </div>
          <div style={{ display: "grid", gap: 20 }}>
            {["15분 만에 완성하는 자취 요리", "냉장고 속 채소를 활용한 한 끼", "이번 주 가장 사랑받은 레시피"].map((t, i) => (
              <div key={t} className="gr-card" style={{ display: "flex", cursor: "pointer" }} onClick={() => setPage("list")}>
                <div style={{ width: 110, flexShrink: 0 }}><Thumb style={THUMB_STYLES[(i + 3) % THUMB_STYLES.length]} /></div>
                <div style={{ padding: 14, display: "flex", alignItems: "center", fontWeight: 700, fontSize: 14 }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fridge AI */}
      <section style={{ background: C.beige, marginTop: 30, padding: "44px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
          <div>
            <h2 className="gr-display" style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>냉장고 속 재료로<br />무엇을 만들 수 있을까요?</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "20px 0" }}>
              {FRIDGE_TAGS.map((t) => <span key={t} className="gr-chip" style={{ background: "#fff" }}>{t} <Plus size={11} style={{ marginLeft: 2 }} /></span>)}
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <button className="gr-btn-secondary" style={{ background: "#fff" }}><Camera size={15} /> 냉장고 사진 업로드</button>
            </div>
            <button className="gr-btn-ai" onClick={() => setPage("ai")}><Wand2 size={16} /> AI 레시피 추천받기</button>
          </div>
          <div className="gr-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: C.ai, marginBottom: 10 }}>
              <Sparkles size={13} /> AI 추천 미리보기
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ width: 90, height: 90, borderRadius: 14, overflow: "hidden", flexShrink: 0 }}><Thumb style={THUMB_STYLES[0]} /></div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>매콤 계란 대파 볶음밥</div>
                <div style={{ fontSize: 12, color: C.gray, marginBottom: 8 }}>12분 · 매우 쉬움</div>
                <span className="gr-chip active" style={{ fontSize: 11, padding: "4px 10px" }}>추천 재료 3개 사용</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly meal */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "44px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
          <h2 className="gr-display" style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>이번 주 식단</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="gr-btn-ai" onClick={() => setPage("meal")}><Sparkles size={14} /> AI로 일주일 식단 만들기</button>
            <button className="gr-btn-secondary" onClick={() => setPage("shopping")}><ShoppingCart size={14} /> 장보기 목록 보기</button>
          </div>
        </div>
        <div className="gr-scrollbar-none" style={{ display: "flex", gap: 14, overflowX: "auto" }}>
          {WEEK.map((d) => (
            <div key={d.day} className="gr-card" style={{ minWidth: 150, flexShrink: 0 }}>
              <div style={{ padding: "10px 12px", fontWeight: 700, fontSize: 13, borderBottom: `1px solid ${C.lightGray}`, display: "flex", justifyContent: "space-between" }}>
                <span>{d.day}요일</span><span style={{ color: C.gray, fontWeight: 500 }}>{d.meal}</span>
              </div>
              <div style={{ aspectRatio: "1/1" }}>{d.thumb ? <Thumb style={d.thumb} /> : <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: C.gray, fontSize: 12 }}>비어있음</div>}</div>
              <div style={{ padding: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, minHeight: 32 }}>{d.title}</div>
                <div style={{ display: "flex", gap: 6, fontSize: 11 }}>
                  <button className="gr-chip" style={{ padding: "4px 8px", fontSize: 11, flex: 1, textAlign: "center" }}>레시피 보기</button>
                  <button className="gr-chip" style={{ padding: "4px 8px", fontSize: 11, flex: 1, textAlign: "center" }}>교체</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "24px" }}>
        <h2 className="gr-display" style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>오늘도 맛있게 만들었어요</h2>
        <p style={{ color: C.gray, fontSize: 14, margin: "6px 0 20px" }}>다른 사용자의 요리 경험과 작은 팁을 확인해보세요.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 18 }}>
          {[
            { name: "정원", text: "면수 양 조절이 포인트였어요! 크림 농도 완벽😋", thumb: THUMB_STYLES[0] },
            { name: "민준", text: "간장버터밥에 참기름 한 방울 추가 추천드려요", thumb: THUMB_STYLES[1] },
            { name: "소이", text: "두부 대신 계란으로도 만들어봤는데 좋았어요", thumb: THUMB_STYLES[2] },
          ].map((p) => (
            <div key={p.name} className="gr-card" onClick={() => setPage("community")} style={{ cursor: "pointer" }}>
              <div style={{ aspectRatio: "4/3" }}><Thumb style={p.thumb} /></div>
              <div style={{ padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: C.beige }} /> {p.name}
                </div>
                <div style={{ fontSize: 13, color: C.brown, lineHeight: 1.5 }}>{p.text}</div>
                <div style={{ display: "flex", gap: 10, marginTop: 10, fontSize: 12, color: C.gray }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><Heart size={12} /> 24</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><MessageCircle size={12} /> 5</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ maxWidth: 1280, margin: "40px auto 0", padding: "0 24px 40px" }}>
        <div style={{ position: "relative", borderRadius: 28, overflow: "hidden", background: C.brown, color: "#fff", padding: "50px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h2 className="gr-display" style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>나만의 레시피를 공유해보세요.</h2>
            <p style={{ color: "#E9D9C9", marginTop: 10, fontSize: 14 }}>사진이 없어도 괜찮아요. AI가 레시피 요약과 완성 이미지를 도와드려요.</p>
          </div>
          <button className="gr-btn-primary" onClick={() => setPage("write")}>레시피 등록하기</button>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  List page                                                          */
/* ------------------------------------------------------------------ */
function ListPage({ openRecipe }) {
  const [activeFilters, setActiveFilters] = useState(["한식", "30분 이하", "닭고기", "쉬움"]);
  const [view, setView] = useState("masonry");
  const removeFilter = (f) => setActiveFilters(activeFilters.filter((x) => x !== f));
  const filterGroups = [
    { label: "음식 종류", options: ["한식", "양식", "중식", "일식", "디저트"] },
    { label: "조리 시간", options: ["15분 이하", "30분 이하", "1시간 이하"] },
    { label: "난이도", options: ["매우 쉬움", "쉬움", "보통"] },
    { label: "식단 유형", options: ["일반식", "다이어트", "채식", "비건", "저탄수화물", "고단백"] },
    { label: "정렬", options: ["최신순", "인기순", "조리 시간순"] },
  ];
  const list = [...RECIPES, ...RECIPES].map((r, i) => ({ ...r, id: `${r.id}-${i}` }));

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ maxWidth: 640, margin: "0 auto 18px" }}>
        <div style={{ position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: 16, top: 15, color: C.gray }} />
          <input className="gr-input" style={{ paddingLeft: 44, borderRadius: 999, height: 50 }} placeholder="요리명, 재료, 작성자를 검색해보세요." />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 10 }}>
        {activeFilters.map((f) => (
          <span key={f} className="gr-chip active" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            {f} <X size={12} onClick={() => removeFilter(f)} style={{ cursor: "pointer" }} />
          </span>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 28, marginTop: 24 }}>
        <aside className="gr-hide-mobile" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {filterGroups.map((g) => (
            <div key={g.label}>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}><SlidersHorizontal size={13} />{g.label}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {g.options.map((o) => (
                  <button key={o} className={`gr-chip ${activeFilters.includes(o) ? "active" : ""}`}
                    style={{ fontSize: 12, padding: "6px 10px" }}
                    onClick={() => setActiveFilters((prev) => prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o])}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </aside>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.gray }}>총 1,284개의 레시피</div>
            <div style={{ display: "flex", gap: 4, background: C.lightGray, borderRadius: 10, padding: 4 }}>
              {[{ k: "masonry", icon: LayoutGrid }, { k: "grid", icon: Grid3x3 }, { k: "list", icon: Rows3 }].map(({ k, icon: I }) => (
                <button key={k} onClick={() => setView(k)} style={{ border: "none", background: view === k ? "#fff" : "transparent", borderRadius: 8, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: view === k ? "0 1px 4px rgba(0,0,0,.1)" : "none" }}>
                  <I size={15} />
                </button>
              ))}
            </div>
          </div>

          {view === "masonry" ? (
            <div style={{ columnCount: 3, columnGap: 20 }}>
              {list.map((r, i) => (
                <div key={r.id} style={{ breakInside: "avoid", marginBottom: 20 }}>
                  <RecipeCard recipe={r} onOpen={openRecipe} variant={i % 3 === 0 ? "tall" : "grid"} />
                </div>
              ))}
            </div>
          ) : view === "grid" ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 20 }}>
              {list.map((r) => <RecipeCard key={r.id} recipe={r} onOpen={openRecipe} />)}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {list.map((r) => (
                <div key={r.id} className="gr-card" style={{ display: "flex", cursor: "pointer" }} onClick={() => openRecipe(r)}>
                  <div style={{ width: 120, flexShrink: 0, aspectRatio: "1/1" }}><Thumb style={r.thumb} /></div>
                  <div style={{ padding: 14, flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: C.gray, display: "flex", gap: 10 }}>
                      <span>{r.author}</span><span>{r.time}</span><span>{r.difficulty}</span><Rating value={r.rating} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Detail page                                                        */
/* ------------------------------------------------------------------ */
function DetailPage({ recipe, toast }) {
  const [servings, setServings] = useState(2);
  const [checked, setChecked] = useState({});
  if (!recipe) return null;
  const base = { "스파게티 면": [160, "g"], "닭다리살": [250, "g"], "양파": [0.5, "개"] };
  const sauce = { "고추장": [1, "큰술"], "고춧가루": [1, "큰술"], "간장": [1, "큰술"] };
  const scale = servings / 2;
  const steps = [
    { title: "재료 손질하기", desc: "닭고기와 채소를 먹기 좋은 크기로 손질합니다.", time: "5분", tip: "닭고기는 키친타올로 물기를 제거하면 잡내가 줄어요." },
    { title: "볶기", desc: "팬에 닭고기와 양념을 넣고 충분히 볶습니다.", time: "8분", tip: "센 불보다는 중불에서 천천히 볶아야 양념이 잘 배어요." },
    { title: "크림 소스 만들기", desc: "생크림과 삶은 면을 넣어 농도를 맞춥니다.", time: "7분", tip: "농도가 너무 되직하면 면수를 조금씩 넣어주세요." },
    { title: "완성하기", desc: "치즈와 파슬리를 올려 완성합니다.", time: "2분", tip: "" },
  ];

  const toggle = (k) => setChecked((c) => ({ ...c, [k]: !c[k] }));

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ borderRadius: 24, overflow: "hidden", aspectRatio: "16/9", marginBottom: 20 }}>
        <Thumb style={recipe.thumb}><span style={{ fontSize: 100 }}>{recipe.thumb.e}</span></Thumb>
      </div>

      <span className="gr-chip active" style={{ fontSize: 11 }}>{recipe.category}</span>
      <h1 className="gr-display" style={{ fontSize: 30, fontWeight: 700, margin: "12px 0 8px" }}>{recipe.title}</h1>
      <p style={{ color: C.gray, fontSize: 14, marginBottom: 14 }}>부드러운 크림소스와 매콤한 닭갈비를 함께 즐기는 간단한 퓨전 파스타입니다.</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, fontSize: 13, color: C.gray, marginBottom: 18 }}>
        <span>작성자 {recipe.author}</span><span>2026.07.20</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Clock size={13} />{recipe.time}</span>
        <span>{recipe.difficulty}</span><span>{servings}인분</span><span>조회 8,204</span><Rating value={recipe.rating} />
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 30 }}>
        {[["좋아요", Heart], ["즐겨찾기", Bookmark], ["공유", Share2], ["식단에 추가", Calendar], ["장보기 목록에 추가", ShoppingCart]].map(([label, Icon]) => (
          <button key={label} className="gr-btn-secondary" style={{ fontSize: 12, padding: "9px 16px" }}><Icon size={13} />{label}</button>
        ))}
      </div>

      {/* AI summary */}
      <div style={{ background: "rgba(183,156,237,0.08)", border: `1px solid ${C.ai}`, borderRadius: 18, padding: 20, marginBottom: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, fontSize: 14, color: C.ai, marginBottom: 12 }}>
          <Sparkles size={15} /> AI가 정리한 핵심 조리 과정
        </div>
        <ol style={{ margin: 0, paddingLeft: 20, color: C.brown, fontSize: 14, lineHeight: 1.9 }}>
          {steps.map((s) => <li key={s.title}>{s.desc}</li>)}
        </ol>
      </div>

      {/* Ingredients */}
      <div style={{ marginBottom: 30 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 className="gr-display" style={{ fontSize: 20, margin: 0 }}>재료</h3>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.lightGray, borderRadius: 999, padding: "4px 8px" }}>
            <button onClick={() => setServings((s) => Math.max(1, s - 1))} style={{ border: "none", background: "#fff", width: 26, height: 26, borderRadius: "50%" }}><Minus size={13} /></button>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{servings}인분</span>
            <button onClick={() => setServings((s) => s + 1)} style={{ border: "none", background: "#fff", width: 26, height: 26, borderRadius: "50%" }}><Plus size={13} /></button>
          </div>
        </div>
        {[["기본 재료", base], ["양념", sauce]].map(([label, group]) => (
          <div key={label} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.green, marginBottom: 8 }}>{label}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {Object.entries(group).map(([name, [amt, unit]]) => (
                <label key={name} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, padding: "8px 0", borderBottom: `1px solid ${C.lightGray}` }}>
                  <input type="checkbox" checked={!!checked[name]} onChange={() => toggle(name)} style={{ width: 18, height: 18, accentColor: C.primary }} />
                  <span style={{ flex: 1, textDecoration: checked[name] ? "line-through" : "none", color: checked[name] ? C.gray : C.brown }}>{name}</span>
                  <span style={{ color: C.gray }}>{Math.round(amt * scale * 10) / 10}{unit}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Steps */}
      <div style={{ marginBottom: 30 }}>
        <h3 className="gr-display" style={{ fontSize: 20, marginBottom: 16 }}>조리 과정</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {steps.map((s, i) => (
            <div key={s.title} style={{ display: "flex", gap: 16 }}>
              <div style={{ width: 88, height: 88, borderRadius: 16, overflow: "hidden", flexShrink: 0 }}><Thumb style={THUMB_STYLES[i % THUMB_STYLES.length]} /></div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", background: C.primary, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{s.title}</span>
                  <span style={{ fontSize: 12, color: C.gray }}>· {s.time}</span>
                </div>
                <p style={{ fontSize: 14, color: C.brown, margin: "0 0 4px" }}>{s.desc}</p>
                {s.tip && <p style={{ fontSize: 12, color: C.green, margin: 0 }}>💡 {s.tip}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tip card */}
      <div style={{ background: C.beige, borderRadius: 18, padding: 20, marginBottom: 30 }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{recipe.author}의 요리 팁</div>
        <p style={{ fontSize: 14, color: C.brown, lineHeight: 1.7, margin: 0 }}>
          크림소스가 너무 되직하면 면수를 조금씩 넣어 농도를 조절하세요. 닭다리살 대신 베이컨이나 새우를 사용해도 잘 어울립니다.
        </p>
      </div>

      {/* Reviews */}
      <div style={{ marginBottom: 30 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 className="gr-display" style={{ fontSize: 20, margin: 0 }}>완성 후기</h3>
          <button className="gr-btn-secondary" style={{ fontSize: 12, padding: "8px 14px" }}>요리 후기 남기기</button>
        </div>
        {[{ n: "민지쿡", t: "정말 쉽고 맛있었어요! 아이도 잘 먹었습니다.", d: "2026.07.18" }, { n: "밥잘먹는곰", t: "새우로 바꿔서 만들어봤는데 대박이에요", d: "2026.07.15" }].map((r) => (
          <div key={r.n} style={{ display: "flex", gap: 12, padding: "14px 0", borderBottom: `1px solid ${C.lightGray}` }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: C.beige, flexShrink: 0 }} />
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 13 }}>{r.n}</span>
                <Rating value={5.0} /><span style={{ fontSize: 11, color: C.gray }}>{r.d}</span>
              </div>
              <p style={{ fontSize: 13, margin: "0 0 6px" }}>{r.t}</p>
              <div style={{ display: "flex", gap: 12, fontSize: 12, color: C.gray }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><ThumbsUp size={12} />8</span>
                <span>답글 달기</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Related */}
      <div>
        <h3 className="gr-display" style={{ fontSize: 20, marginBottom: 16 }}>이 레시피와 함께 보면 좋아요</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16 }}>
          {RECIPES.filter((r) => r.id !== recipe.id).slice(0, 4).map((r) => <RecipeCard key={r.id} recipe={r} onOpen={() => {}} />)}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  AI generate page                                                   */
/* ------------------------------------------------------------------ */
function AiGeneratePage({ toast }) {
  const [step, setStep] = useState(0);
  const [text, setText] = useState("집에 계란, 양파, 참치가 있어요.\n밥과 함께 먹을 수 있는 매콤한 요리를 만들어주세요.");
  const [ingredients, setIngredients] = useState(["계란", "양파", "참치", "밥"]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const loadingStages = ["재료 조합을 분석하고 있어요.", "조리 순서를 만들고 있어요.", "완성 이미지를 준비하고 있어요."];
  const [stage, setStage] = useState(0);

  const generate = () => {
    setLoading(true); setResult(null); setStage(0);
    let s = 0;
    const t = setInterval(() => {
      s += 1;
      if (s >= loadingStages.length) {
        clearInterval(t);
        setLoading(false);
        setResult({
          title: "참치 계란 고추장 볶음밥",
          intro: "냉장고 속 참치와 계란만으로 매콤하게 즐기는 간단한 한 그릇 요리입니다.",
          time: "12분", difficulty: "매우 쉬움",
          ingredients: ["참치 1캔", "계란 2개", "양파 1/4개", "밥 1공기", "고추장 1큰술", "고춧가루 약간"],
          steps: ["양파를 잘게 다져 팬에 볶는다.", "참치를 넣고 기름을 함께 볶는다.", "밥과 고추장을 넣어 볶은 뒤 계란후라이를 올린다."],
          alt: "참치 대신 스팸으로 대체 가능",
          nutrition: "약 480kcal · 단백질 22g",
        });
      } else setStage(s);
    }, 700);
  };

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(183,156,237,0.12)", color: C.ai, padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700, marginBottom: 10 }}>
          <Sparkles size={13} /> AI 레시피 생성
        </div>
        <h1 className="gr-display" style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>한 끼의 생각이 레시피와 이미지로</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        {/* left form */}
        <div className="gr-card" style={{ padding: 24 }}>
          <div style={{ marginBottom: 22 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>1. 무엇을 만들고 싶나요?</div>
            <textarea className="gr-input" rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="먹고 싶은 음식이나 현재 상황을 자유롭게 적어주세요." />
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>2. 보유 재료</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {ingredients.map((t) => (
                <span key={t} className="gr-chip active" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  {t} <X size={11} style={{ cursor: "pointer" }} onClick={() => setIngredients(ingredients.filter((x) => x !== t))} />
                </span>
              ))}
              <button className="gr-chip" onClick={() => setIngredients([...ingredients, "새 재료"])}><Plus size={11} /> 추가</button>
            </div>
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>3. 조건 선택</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {["인분", "조리 시간", "난이도", "음식 종류", "매운맛", "알레르기 제외"].map((f) => (
                <select key={f} className="gr-input" style={{ fontSize: 13 }} defaultValue="">
                  <option value="" disabled>{f}</option>
                  <option>선택 1</option><option>선택 2</option>
                </select>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 26 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>4. 결과 생성 옵션</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["핵심 조리 과정 요약", "완성 이미지 생성", "대체 재료 추천", "영양 정보 제공", "장보기 목록 생성"].map((o) => (
                <label key={o} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13 }}>
                  <input type="checkbox" defaultChecked style={{ accentColor: C.primary, width: 16, height: 16 }} /> {o}
                </label>
              ))}
            </div>
          </div>

          <button className="gr-btn-ai" style={{ width: "100%", justifyContent: "center", padding: "14px" }} onClick={generate}>
            <Wand2 size={16} /> 나만의 레시피 만들기
          </button>
        </div>

        {/* right result */}
        <div>
          {!loading && !result && (
            <div className="gr-card" style={{ height: "100%", minHeight: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.gray, gap: 10, padding: 30, textAlign: "center" }}>
              <Sparkles size={30} color={C.ai} />
              <div style={{ fontSize: 14 }}>왼쪽에서 조건을 입력하고<br />레시피 만들기를 눌러보세요.</div>
            </div>
          )}
          {loading && (
            <div className="gr-card" style={{ padding: 30, display: "flex", flexDirection: "column", gap: 16 }}>
              {loadingStages.map((s, i) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, opacity: i <= stage ? 1 : 0.35 }}>
                  {i < stage ? <Check size={16} color={C.green} /> : i === stage ? <RefreshCw size={16} color={C.ai} className="gr-heart-pop" /> : <div style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${C.lightGray}` }} />}
                  <span style={{ fontSize: 14 }}>{s}</span>
                </div>
              ))}
              <div className="gr-skeleton" style={{ height: 160, borderRadius: 14, marginTop: 6 }} />
            </div>
          )}
          {result && !loading && (
            <div className="gr-fade-in" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="gr-card" style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ aspectRatio: "16/9" }}><Thumb style={THUMB_STYLES[1]}><span style={{ fontSize: 70 }}>🍚</span></Thumb></div>
                <div style={{ padding: 18 }}>
                  <div className="gr-display" style={{ fontSize: 19, fontWeight: 700, marginBottom: 6 }}>{result.title}</div>
                  <p style={{ fontSize: 13, color: C.gray, margin: "0 0 10px" }}>{result.intro}</p>
                  <div style={{ display: "flex", gap: 14, fontSize: 12, color: C.gray }}>
                    <span>{result.time}</span><span>{result.difficulty}</span>
                  </div>
                </div>
              </div>
              <div className="gr-card" style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>재료</div>
                <div style={{ fontSize: 13, color: C.brown, lineHeight: 1.9 }}>{result.ingredients.join(" · ")}</div>
              </div>
              <div className="gr-card" style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>조리 순서</div>
                <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.9 }}>{result.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </div>
              <div className="gr-card" style={{ padding: 18, display: "flex", gap: 20, flexWrap: "wrap" }}>
                <div><div style={{ fontSize: 11, color: C.gray }}>대체 재료</div><div style={{ fontSize: 13, fontWeight: 700 }}>{result.alt}</div></div>
                <div><div style={{ fontSize: 11, color: C.gray }}>영양 정보</div><div style={{ fontSize: 13, fontWeight: 700 }}>{result.nutrition}</div></div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <button className="gr-btn-primary" onClick={() => toast("내 레시피로 저장했어요")}>내 레시피로 저장</button>
                <button className="gr-btn-secondary">내용 수정하기</button>
                <button className="gr-btn-secondary" onClick={generate}><RefreshCw size={13} />이미지 다시 생성</button>
                <button className="gr-btn-secondary" onClick={generate}>다른 레시피 만들기</button>
                <button className="gr-btn-primary" style={{ background: C.green }}>게시하기</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Simple stub pages (meal / shopping / community / mypage / auth / write) */
/* ------------------------------------------------------------------ */
function EmptyState({ title, desc, action }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px", color: C.gray }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>🍽️</div>
      <div style={{ fontWeight: 700, color: C.brown, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13, marginBottom: 16 }}>{desc}</div>
      {action}
    </div>
  );
}

function MealPage({ setPage }) {
  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <ChevronLeft size={18} /><h2 className="gr-display" style={{ fontSize: 22, margin: 0 }}>2026년 7월 4주차</h2><ChevronRight size={18} />
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="gr-btn-ai"><Sparkles size={14} />AI 식단 자동 생성</button>
          <button className="gr-btn-secondary" onClick={() => setPage("shopping")}><ShoppingCart size={14} />장보기 목록 만들기</button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 12 }}>
        {WEEK.map((d) => (
          <div key={d.day} className="gr-card" style={{ minHeight: 220 }}>
            <div style={{ padding: 10, fontWeight: 700, fontSize: 13, borderBottom: `1px solid ${C.lightGray}` }}>{d.day}</div>
            {["아침", "점심", "저녁", "간식"].map((m) => (
              <div key={m} style={{ padding: 8, borderBottom: `1px dashed ${C.lightGray}`, fontSize: 11, color: C.gray, minHeight: 40 }}>
                <div style={{ fontWeight: 700, marginBottom: 3 }}>{m}</div>
                {m === d.meal && d.title !== "직접 정하기" ? <span style={{ color: C.brown }}>{d.title}</span> : <span>+ 추가</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ShoppingPage() {
  const groups = {
    채소: [["양파", "2개"], ["대파", "1단"]],
    육류: [["닭다리살", "500g"]],
    유제품: [["생크림", "200ml"], ["파마산 치즈", "50g"]],
    양념: [["고추장", "2큰술"], ["간장", "3큰술"]],
  };
  const [checked, setChecked] = useState({});
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 className="gr-display" style={{ fontSize: 22, margin: 0 }}>장보기 목록</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="gr-btn-secondary" style={{ fontSize: 12, padding: "8px 14px" }}>전체 선택</button>
          <button className="gr-btn-secondary" style={{ fontSize: 12, padding: "8px 14px" }}>목록 공유</button>
        </div>
      </div>
      {Object.entries(groups).map(([g, items]) => (
        <div key={g} style={{ marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: C.green, marginBottom: 8 }}>{g}</div>
          {items.map(([name, qty]) => {
            const k = g + name;
            return (
              <label key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${C.lightGray}`, fontSize: 14 }}>
                <input type="checkbox" checked={!!checked[k]} onChange={() => setChecked((c) => ({ ...c, [k]: !c[k] }))} style={{ width: 18, height: 18, accentColor: C.primary }} />
                <span style={{ flex: 1, textDecoration: checked[k] ? "line-through" : "none", color: checked[k] ? C.gray : C.brown }}>{name}</span>
                <span style={{ color: C.gray }}>{qty}</span>
              </label>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function CommunityPage() {
  const [tab, setTab] = useState("인기");
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ display: "flex", gap: 18, marginBottom: 22, borderBottom: `1px solid ${C.beige}` }}>
        {["인기", "최신", "요리 후기", "질문", "자유 이야기"].map((t) => (
          <div key={t} onClick={() => setTab(t)} style={{ paddingBottom: 10, fontSize: 14, fontWeight: 700, color: tab === t ? C.primary : C.gray, borderBottom: tab === t ? `2px solid ${C.primary}` : "2px solid transparent", cursor: "pointer" }}>{t}</div>
        ))}
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="gr-card" style={{ marginBottom: 16, padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.beige }} />
            <div><div style={{ fontWeight: 700, fontSize: 13 }}>요리하는정원</div><div style={{ fontSize: 11, color: C.gray }}>2시간 전</div></div>
          </div>
          <p style={{ fontSize: 14, margin: "0 0 10px" }}>오늘 처음으로 크림 파스타 만들어봤는데 대성공이에요! 레시피 그대로 따라했더니 실패 없이 완성했어요 🍝</p>
          <div style={{ borderRadius: 14, overflow: "hidden", aspectRatio: "16/9", marginBottom: 10 }}><Thumb style={THUMB_STYLES[i % 6]} /></div>
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: C.gray }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><Heart size={13} />32</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><MessageCircle size={13} />6</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}><Bookmark size={13} />저장</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function MyPage({ setPage }) {
  const [tab, setTab] = useState("내가 작성한 레시피");
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "28px 24px 60px" }}>
      <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 30, flexWrap: "wrap" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: C.beige, display: "flex", alignItems: "center", justifyContent: "center" }}><User size={30} color={C.brown} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 18 }}>초록식탁</div>
          <div style={{ fontSize: 13, color: C.gray, margin: "4px 0 8px" }}>채소로 만드는 건강한 한 끼를 좋아합니다 🥬</div>
          <div style={{ display: "flex", gap: 16, fontSize: 12, color: C.gray }}>
            <span>팔로워 342</span><span>팔로잉 128</span><span>레시피 24</span><span>받은 좋아요 3,204</span>
          </div>
        </div>
        <button className="gr-btn-secondary">프로필 수정</button>
      </div>
      <div style={{ display: "flex", gap: 18, marginBottom: 20, borderBottom: `1px solid ${C.beige}`, overflowX: "auto" }}>
        {["내가 작성한 레시피", "저장한 레시피", "좋아요한 레시피", "요리 후기", "주간 식단", "장보기 목록"].map((t) => (
          <div key={t} onClick={() => setTab(t)} style={{ paddingBottom: 10, fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", color: tab === t ? C.primary : C.gray, borderBottom: tab === t ? `2px solid ${C.primary}` : "2px solid transparent", cursor: "pointer" }}>{t}</div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 18 }}>
        {RECIPES.slice(0, 3).map((r) => <RecipeCard key={r.id} recipe={r} onOpen={() => {}} />)}
      </div>
    </div>
  );
}

function AuthPage() {
  return (
    <div style={{ maxWidth: 960, margin: "40px auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderRadius: 24, overflow: "hidden", boxShadow: "0 10px 40px rgba(64,41,31,0.1)" }}>
      <div className="gr-hide-mobile"><Thumb style={THUMB_STYLES[3]}><span style={{ fontSize: 90 }}>🍳</span></Thumb></div>
      <div style={{ background: "#fff", padding: 40 }}>
        <div className="gr-display" style={{ fontSize: 22, fontWeight: 700, marginBottom: 20 }}>깃깔나는 레시피에 오신 걸 환영해요</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
          <input className="gr-input" placeholder="이메일" />
          <input className="gr-input" placeholder="비밀번호" type="password" />
        </div>
        <button className="gr-btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 12 }}>로그인</button>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="gr-btn-secondary" style={{ flex: 1, justifyContent: "center" }}>Google</button>
          <button className="gr-btn-secondary" style={{ flex: 1, justifyContent: "center", background: "#FEE500", border: "none" }}>Kakao</button>
        </div>
      </div>
    </div>
  );
}

function WritePage({ toast }) {
  const [step, setStep] = useState(1);
  const stepsLabel = ["기본 정보", "재료", "조리 과정", "이미지", "공개 설정", "미리보기"];
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 24px 100px" }}>
      <div className="gr-scrollbar-none" style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 24 }}>
        {stepsLabel.map((s, i) => (
          <span key={s} className={`gr-chip ${step === i + 1 ? "active" : ""}`} onClick={() => setStep(i + 1)}>{i + 1}. {s}</span>
        ))}
      </div>
      {step === 1 && (
        <div className="gr-card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 13, fontWeight: 700 }}>레시피 제목</span><button className="gr-btn-ai" style={{ padding: "4px 10px", fontSize: 11 }}><Sparkles size={11} />제목 추천</button></div>
            <input className="gr-input" placeholder="예: 매콤 크림 닭갈비 파스타" />
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}><span style={{ fontSize: 13, fontWeight: 700 }}>한 줄 소개</span><button className="gr-btn-ai" style={{ padding: "4px 10px", fontSize: 11 }}><Sparkles size={11} />설명 다듬기</button></div>
            <input className="gr-input" placeholder="이 레시피를 한 문장으로 소개해주세요" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            <input className="gr-input" placeholder="조리 시간" />
            <input className="gr-input" placeholder="난이도" />
            <input className="gr-input" placeholder="인분" />
          </div>
        </div>
      )}
      {step !== 1 && (
        <EmptyState title={`${stepsLabel[step - 1]} 입력`} desc="이 단계의 세부 입력 폼이 이어집니다." />
      )}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: `1px solid ${C.beige}`, padding: 14, display: "flex", gap: 10, justifyContent: "center", zIndex: 120 }}>
        <button className="gr-btn-secondary">임시 저장</button>
        <button className="gr-btn-secondary">미리보기</button>
        <button className="gr-btn-primary" onClick={() => toast("레시피가 게시되었어요")}>게시하기</button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App root                                                           */
/* ------------------------------------------------------------------ */
export default function App() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(RECIPES[0]);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@600;700&family=Noto+Sans+KR:wght@400;500;700;800&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const toast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 1800);
  };

  const openRecipe = (r) => { setSelected(r); setPage("detail"); window.scrollTo(0, 0); };

  const pages = {
    home: <Home setPage={setPage} openRecipe={openRecipe} toast={toast} />,
    list: <ListPage openRecipe={openRecipe} />,
    detail: <DetailPage recipe={selected} toast={toast} />,
    ai: <AiGeneratePage toast={toast} />,
    meal: <MealPage setPage={setPage} />,
    shopping: <ShoppingPage />,
    community: <CommunityPage />,
    mypage: <MyPage setPage={setPage} />,
    auth: <AuthPage />,
    write: <WritePage toast={toast} />,
  };

  return (
    <div className="gr-app">
      <style>{GLOBAL_CSS}</style>
      <Header page={page} setPage={setPage} loggedIn={page !== "auth"} />
      {pages[page] || pages.home}
      <BottomNav page={page} setPage={setPage} />
      <FloatingAI setPage={setPage} toast={toast} />
      {toastMsg && <div className="gr-toast">{toastMsg}</div>}

      <footer className="gr-hide-mobile" style={{ background: "#fff", borderTop: `1px solid ${C.beige}`, marginTop: 20, padding: "36px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <ChefHat size={16} color={C.primary} /><span className="gr-display" style={{ fontWeight: 700 }}>깃깔나는 레시피</span>
            </div>
            <p style={{ fontSize: 12, color: C.gray, maxWidth: 320 }}>한 끼의 생각이 레시피와 이미지로. AI와 함께하는 감각적인 레시피 커뮤니티입니다.</p>
          </div>
          <div style={{ display: "flex", gap: 40, flexWrap: "wrap", fontSize: 12, color: C.gray }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span>이용약관</span><span>개인정보처리방침</span><span>문의하기</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span>공지사항</span><span>GitHub</span><span>Instagram</span><span>고객센터</span>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1280, margin: "20px auto 0", fontSize: 11, color: C.gray }}>© 2026 깃깔나는 레시피. All rights reserved.</div>
      </footer>
    </div>
  );
}
