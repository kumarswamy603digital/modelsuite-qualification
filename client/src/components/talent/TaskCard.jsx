import { claimTask } from '../../api/talent';

const STATUS_CLASS = {
  Open:      'status-badge-Open',
  Claimed:   'status-badge-Claimed',
  Submitted: 'status-badge-Submitted',
  Approved:  'status-badge-Approved',
  Rejected:  'status-badge-Rejected',
};

// Helper to calculate days until due date
const getDaysUntilDue = (dueDate) => {
  if (!dueDate) return null;
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = due - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

// Helper to get deadline badge info
const getDeadlineBadge = (dueDate) => {
  const daysUntilDue = getDaysUntilDue(dueDate);
  if (daysUntilDue === null) return null;
  
  if (daysUntilDue < 0) {
    return { label: 'Overdue', color: '#EF4444', bg: 'rgba(239, 68, 68, 0.1)' };
  } else if (daysUntilDue <= 1) {
    return { label: 'Due Soon', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)' };
  }
  return null;
};

const TaskCard = ({ task, showClaimButton = false, onClaimed }) => {

  const handleClaim = async () => {
    try {
      await claimTask(task._id);
      if (onClaimed) onClaimed();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to claim task');
    }
  };

  const deadlineBadge = getDeadlineBadge(task.dueDate);

  return (
    <div className="bg-bg-card border border-border rounded-xl p-5 flex flex-col gap-3 hover:border-border-light hover:-translate-y-0.5 transition-all cursor-default">

      {/* Header: title + status */}
      <div className="flex items-start justify-between gap-2.5">
        <p className="text-[15px] font-semibold text-text-primary leading-snug">{task.title || 'Untitled Task'}</p>
        {task.status && (
          <span className={`shrink-0 inline-block px-2.5 py-[3px] rounded-full text-[11px] font-semibold tracking-[0.3px] ${STATUS_CLASS[task.status] || ''}`}>
            {task.status}
          </span>
        )}
      </div>

      
      {task.description && (
        <p className="text-[13px] text-text-muted leading-relaxed">{task.description}</p>
      )}

      {/* Meta row */}
      <div className="flex items-center justify-between flex-wrap gap-2 mt-auto">
        
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-text-faint">
            {task.dueDate ? `Due: ${task.dueDate}` : 'No due date'}
          </span>
          {deadlineBadge && (
            <span style={{
              display: 'inline-block',
              paddingLeft: '6px',
              paddingRight: '6px',
              paddingTop: '2px',
              paddingBottom: '2px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: '600',
              color: deadlineBadge.color,
              backgroundColor: deadlineBadge.bg,
              fontFamily: 'Inter, sans-serif'
            }}>
              {deadlineBadge.label}
            </span>
          )}
        </div>

        {task.createdBy?.name && (
          <span className="text-[12px] text-text-faint">By {task.createdBy.name}</span>
        )}
      </div>

      {showClaimButton && (
        <button onClick={handleClaim}
          className="w-full py-2.5 rounded-lg border-none text-[13px] font-semibold text-white cursor-pointer btn-gradient font-sans mt-1">
          Claim Task →
        </button>
      )}
    </div>
  );
};

export default TaskCard;
