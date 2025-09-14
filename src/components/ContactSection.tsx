import { useTheme } from "@/theme/ThemeContext";

export default function ContactSection() {
  const { theme } = useTheme();

  const t =
    theme === "dark"
      ? {
          leftBg: "rgba(21,21,21,.75)",
          rightBg: "rgba(21,21,21,.65)",
          border: "rgba(255,252,242,.08)",
          ink: "#FFFCF2",
          sub: "rgba(255,252,242,.78)",
          inputBg: "rgba(255,255,255,.06)",
          inputBorder: "rgba(255,252,242,.14)",
          inputInk: "#FFFCF2",
          btnBg: "#EB5E28",
          btnInk: "#FFFCF2",
          shadowLeft: "0 20px 70px rgba(0,0,0,.45)",
          shadowRight: "0 20px 70px rgba(0,0,0,.45)",
        }
      : {
          leftBg: "rgba(255,252,242,.88)",
          rightBg: "rgba(255,252,242,.92)",
          border: "rgba(37,36,34,.12)",
          ink: "#252422",
          sub: "rgba(37,36,34,.78)",
          inputBg: "rgba(37,36,34,.04)",
          inputBorder: "rgba(37,36,34,.15)",
          inputInk: "#252422",
          btnBg: "#EB5E28",
          btnInk: "#FFFCF2",
          shadowLeft: "0 20px 70px rgba(37,36,34,.10)",
          shadowRight: "0 20px 70px rgba(37,36,34,.10)",
        };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Copy */}
        <div
          style={{
            background: t.leftBg,
            border: `1px solid ${t.border}`,
            boxShadow: t.shadowLeft,
            borderRadius: 18,
            padding: 24,
            color: t.ink,
          }}
        >
          <p
            style={{
              letterSpacing: ".18em",
              fontSize: 12,
              fontWeight: 700,
              opacity: 0.8,
              margin: 0,
            }}
          >
            COLABORACIÓN
          </p>

          <h2
            style={{
              marginTop: 12,
              marginBottom: 12,
              fontSize: 38,
              lineHeight: 1.15,
              fontWeight: 900,
            }}
          >
            Cuéntame sobre tu{" "}
            <span style={{ color: "#EB5E28" }}>sueño</span>, tu proyecto o una
            oportunidad laboral.
          </h2>

          <p style={{ color: t.sub, marginTop: 6 }}>
            Diseño de producto end-to-end: research, UX, UI, prototipos y
            systems.
          </p>
        </div>

        {/* Form */}
        <form
          className="grid gap-4"
          onSubmit={(e) => e.preventDefault()}
          style={{
            background: t.rightBg,
            border: `1px solid ${t.border}`,
            boxShadow: t.shadowRight,
            borderRadius: 18,
            padding: 20,
            color: t.ink,
          }}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <label className="grid gap-1">
              <span style={{ fontSize: 12, opacity: 0.75 }}>Nombre*</span>
              <input
                required
                type="text"
                placeholder="Nombre*"
                style={{
                  background: t.inputBg,
                  border: `1px solid ${t.inputBorder}`,
                  color: t.inputInk,
                  outline: "none",
                  borderRadius: 10,
                  padding: "10px 12px",
                }}
              />
            </label>

            <label className="grid gap-1">
              <span style={{ fontSize: 12, opacity: 0.75 }}>Email*</span>
              <input
                required
                type="email"
                placeholder="Email*"
                style={{
                  background: t.inputBg,
                  border: `1px solid ${t.inputBorder}`,
                  color: t.inputInk,
                  outline: "none",
                  borderRadius: 10,
                  padding: "10px 12px",
                }}
              />
            </label>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="grid gap-1">
              <span style={{ fontSize: 12, opacity: 0.75 }}>Empresa</span>
              <input
                type="text"
                placeholder="Empresa"
                style={{
                  background: t.inputBg,
                  border: `1px solid ${t.inputBorder}`,
                  color: t.inputInk,
                  outline: "none",
                  borderRadius: 10,
                  padding: "10px 12px",
                }}
              />
            </label>

            <label className="grid gap-1">
              <span style={{ fontSize: 12, opacity: 0.75 }}>Cargo</span>
              <input
                type="text"
                placeholder="Cargo"
                style={{
                  background: t.inputBg,
                  border: `1px solid ${t.inputBorder}`,
                  color: t.inputInk,
                  outline: "none",
                  borderRadius: 10,
                  padding: "10px 12px",
                }}
              />
            </label>
          </div>

          <label className="grid gap-1">
            <span style={{ fontSize: 12, opacity: 0.75 }}>
              Cuéntame sobre tu proyecto…
            </span>
            <textarea
              rows={6}
              placeholder="Cuéntame sobre tu proyecto…"
              style={{
                background: t.inputBg,
                border: `1px solid ${t.inputBorder}`,
                color: t.inputInk,
                outline: "none",
                borderRadius: 10,
                padding: "10px 12px",
                resize: "vertical",
              }}
            />
          </label>

          <div>
            <button
              type="submit"
              style={{
                background: t.btnBg,
                color: t.btnInk,
                border: "none",
                padding: "10px 16px",
                borderRadius: 12,
                fontWeight: 800,
                boxShadow:
                  theme === "dark"
                    ? "0 10px 40px rgba(235,94,40,.35)"
                    : "0 10px 40px rgba(235,94,40,.20)",
              }}
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
