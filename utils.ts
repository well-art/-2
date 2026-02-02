export const checkIsNew = (dateStr: string): boolean => {
  if (!dateStr) return false;
  try {
    const date = new Date(dateStr.replace(/\//g, '-')); // Handle both / and - separators
    const today = new Date();
    // Reset time part to compare dates only
    date.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    const diffTime = today.getTime() - date.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    
    // 如果 diffDays <= 30，表示是過去30天內，或者是負數(未來日期)
    // 只要是未來日期，或是過去30天內，都顯示 NEW
    return diffDays <= 30;
  } catch (e) {
    return false;
  }
};