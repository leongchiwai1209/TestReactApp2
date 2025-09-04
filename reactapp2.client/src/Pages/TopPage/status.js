const badgeBase = { display: 'inline-flex', alignItems: 'center', padding: '8px 14px', borderRadius: 12, color: '#fff', fontWeight: 700 };
export const badgeOk = { ...badgeBase, background: '#22c55e' };
export const badgeWarn = { ...badgeBase, background: '#f59e0b' };


export function statusInfoFrom(status) {
    return status === 'none'
        ? { label: 'なし', style: badgeOk }
        : { label: '貸出中', style: badgeWarn };
}


export default statusInfoFrom;