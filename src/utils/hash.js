export async function generateSerial(userId, courseId) {
  try {
    const text = `${userId}::${courseId}::${Date.now()}::${Math.random()}`;
    const enc = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest("SHA-256", enc);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return hashHex.slice(0, 32); // short serial
  } catch (e) {
    // fallback
    return `S-${userId.slice(0, 6)}-${courseId.slice(0, 6)}-${Math.floor(
      Math.random() * 1e6
    )}`;
  }
}
