
// =====================================
// ARTHAMITRA - API CONNECTION
// =====================================

window.api = async function (method, url, body = null) {
    try {
        const response = await fetch(url, {
            method: method,
            credentials: "same-origin",
            headers: body
                ? { "Content-Type": "application/json" }
                : {},
            body: body ? JSON.stringify(body) : undefined
        });

        const text = await response.text();

        let data = {};

        try {
            data = text ? JSON.parse(text) : {};
        } catch {
            throw new Error(
                "Server returned an invalid response. Please try again."
            );
        }

        if (!response.ok) {
            throw new Error(
                data.error || "Request failed. Please try again."
            );
        }

        return data;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};
