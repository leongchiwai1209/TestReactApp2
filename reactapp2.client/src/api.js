export async function fetchUser() {
    // 例: 実装時は /api/me を fetch して { employeeNo, name } を返す
    return { employeeNo: "0001", name: "田中 太郎" }; // ダミー
}


export async function fetchRentalStatus(employeeNo) {
    // 例: /api/rentals/status?employeeNo=XXXX → { status: "none" | "borrowing" }
    return "none"; // ダミー
}


export async function logout() {
    // 例: await fetch("/api/logout", { method: "POST" });
    return true;
}