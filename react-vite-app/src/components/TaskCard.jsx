import PropTypes from 'prop-types'

const TaskCard = ({ task, onEdit, onDelete, onStatusToggle }) => {
  const priorityColors = {
    High: 'bg-red-50 text-red-700 ring-red-600/20',
    Medium: 'bg-yellow-50 text-yellow-800 ring-yellow-600/20',
    Low: 'bg-green-50 text-green-700 ring-green-600/20',
  }

  const statusColors = {
    Done: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    'In Progress': 'bg-blue-50 text-blue-700 ring-blue-600/20',
    Todo: 'bg-gray-50 text-gray-600 ring-gray-500/10',
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2">
          <span
            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
              priorityColors[task.priority]
            }`}
          >
            {task.priority}
          </span>
          <span
            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
              statusColors[task.status]
            }`}
          >
            {task.status}
          </span>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 rounded hover:bg-indigo-50 transition-colors"
            title="Edit"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 rounded hover:bg-red-50 transition-colors"
            title="Delete"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
        {task.title}
      </h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-3 flex-grow">
        {task.description}
      </p>

      <button
        onClick={() => onStatusToggle(task.id)}
        className={`mt-auto w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors border ${
          task.status === 'Done'
            ? 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            : 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100'
        }`}
      >
        {task.status === 'Done' ? 'Mark as Not Done' : 'Mark as Done'}
      </button>
    </div>
  )
}

TaskCard.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    priority: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onStatusToggle: PropTypes.func.isRequired,
}

export default TaskCard
