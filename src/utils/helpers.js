const today = new Date();

export const isExpired = (dateStr) => new Date(dateStr) < today;

export const isExpiringSoon = (dateStr) => {
    const d = new Date(dateStr);
    const diff = (d - today) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 90;
};