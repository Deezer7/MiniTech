import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main
            style={{
                minHeight: "60vh",
                display: "grid",
                placeItems: "center",
                padding: "48px 24px",
                textAlign: "center",
            }}
        >
            <section style={{ maxWidth: "560px" }}>
                <p style={{ color: "var(--accent)", fontFamily: "var(--mono)", fontSize: "18px" }}>
                    ERROR 404
                </p>
                <h1 style={{ margin: "12px 0 16px" }}>Page not found</h1>
                <p style={{ color: "var(--text-2)", marginBottom: "28px" }}>
                    The page you’re looking for may have moved or doesn’t exist. Let’s get you back to MiniTech.
                </p>
                <Link
                    to="/"
                    style={{
                        display: "inline-block",
                        padding: "12px 20px",
                        borderRadius: "10px",
                        background: "var(--accent)",
                        color: "white",
                        textDecoration: "none",
                        fontWeight: 600,
                    }}
                >
                    Back to home
                </Link>
            </section>
        </main>
    );
}

export default NotFound;
