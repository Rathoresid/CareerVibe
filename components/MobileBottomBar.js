"use client";
import { Search, Heart, SlidersHorizontal, BarChart3 } from "lucide-react";

export default function MobileBottomBar({
  T, isDark, activeTab, setActiveTab, savedCount = 0,
  onOpenLeftDrawer, onOpenRightDrawer,
}) {
  const items = [
    { id: "find", icon: <Search size={18} />, label: "Jobs" },
    { id: "saved", icon: <Heart size={18} />, label: "Saved", badge: savedCount },
    { id: "filters", icon: <SlidersHorizontal size={18} />, label: "Filters", action: onOpenLeftDrawer },
    { id: "insights", icon: <BarChart3 size={18} />, label: "Insights", action: onOpenRightDrawer },
  ];

  return (
    <nav className="mobile-bottom-bar" style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      height: 56, display: "flex", alignItems: "stretch", zIndex: 900,
      background: T.bg2, borderTop: `1.5px solid ${T.ink || T.border}`,
      backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
      paddingBottom: "env(safe-area-inset-bottom, 0px)",
    }}>
      {items.map(item => {
        const isActive = !item.action && activeTab === item.id;
        return (
          <button key={item.id}
            onClick={() => {
              if (item.action) { item.action(); return; }
              setActiveTab(item.id);
            }}
            style={{
              flex: 1, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "0.125rem",
              border: "none", background: "transparent",
              color: isActive ? T.accent : T.text3,
              cursor: "pointer", fontSize: "0.5625rem", fontWeight: isActive ? 600 : 400,
              position: "relative", transition: "all 0.15s",
            }}
          >
            <div style={{ position: "relative" }}>
              {item.icon}
              {item.badge > 0 && (
                <span style={{
                  position: "absolute", top: -4, right: -8,
                  width: 14, height: 14, borderRadius: "50%",
                  background: "#EF4444", color: "#fff",
                  fontSize: "0.5rem", fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {item.badge > 9 ? "9+" : item.badge}
                </span>
              )}
            </div>
            <span>{item.label}</span>
            {isActive && (
              <div style={{
                position: "absolute", top: 0, left: "25%", right: "25%",
                height: 2, borderRadius: "0 0 2px 2px", background: T.accent,
              }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
