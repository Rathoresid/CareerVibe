import io

p = 'components/LeftSidebar.js'
s = io.open(p, encoding='utf8').read()

old = '''                    onMouseEnter={(e) => {
                      if (!active)
                        e.currentTarget.style.background =
                          "rgba(255,255,255,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      if (!active)
                        e.currentTarget.style.background =
                          "rgba(255,255,255,0.03)";
                    }}'''
new = '''                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.background = T.bg4;
                        e.currentTarget.style.boxShadow = `2px 2px 0 ${T.border}`;
                        e.currentTarget.style.transform = "translate(-1px,-1px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.background = T.bg3;
                        e.currentTarget.style.boxShadow = "none";
                        e.currentTarget.style.transform = "translate(0,0)";
                      }
                    }}'''
n = s.count(old)
s = s.replace(old, new)
io.open(p, 'w', encoding='utf8', newline='').write(s)
print("pill hovers replaced:", n)
