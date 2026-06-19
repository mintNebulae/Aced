export function StatusDropdown({ currentStatus, onChange }) {
  const options = ['Unsolved', 'In Progress']

  return (
    <select
      value={currentStatus}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-200"
    >
      <option value={currentStatus}>{currentStatus}</option>
      {options
        .filter((option) => option !== currentStatus)
        .map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
    </select>
  )
}
