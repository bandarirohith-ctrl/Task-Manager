export const initialTasks = [
  {
    id: '1',
    title: 'Review Project Requirements',
    description:
      'Analyze the functional and non-functional requirements for the TaskFlow dashboard.',
    priority: 'High',
    status: 'In Progress',
  },
  {
    id: '2',
    title: 'Setup Development Environment',
    description: 'Install Node.js, VS Code, and necessary extensions.',
    priority: 'Medium',
    status: 'Done',
  },
  {
    id: '3',
    title: 'Draft Component Architecture',
    description:
      'Create a diagram showing the component hierarchy and state flow.',
    priority: 'Low',
    status: 'Todo',
  },
  {
    id: '4',
    title: 'Implement Task Filtering',
    description: 'Add functionality to filter tasks by status and priority.',
    priority: 'High',
    status: 'Todo',
  },
]

export const PRIORITY_LEVELS = ['High', 'Medium', 'Low']
export const STATUS_LEVELS = ['Todo', 'In Progress', 'Done']
