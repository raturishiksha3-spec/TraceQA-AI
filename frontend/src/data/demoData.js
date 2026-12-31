// Fictional records for the Week 2 frontend demonstration, not actual test results.
export const requirements = [
  { id: 'REQ-001', title: 'Sign in with email and password', priority: 'High', status: 'Approved' },
  { id: 'REQ-002', title: 'Reset a forgotten password', priority: 'High', status: 'Approved' },
  { id: 'REQ-003', title: 'Assign project roles', priority: 'Medium', status: 'In review' },
  { id: 'REQ-004', title: 'Filter issues by status', priority: 'Medium', status: 'Approved' },
  { id: 'REQ-005', title: 'Notify owners of new defects', priority: 'Medium', status: 'Draft' },
  { id: 'REQ-006', title: 'Export a filtered report', priority: 'Low', status: 'In review' },
  { id: 'REQ-007', title: 'Archive a closed project', priority: 'Low', status: 'Draft' },
  { id: 'REQ-008', title: 'Record changes in the audit log', priority: 'High', status: 'Approved' },
]

export const testCases = [
  { id: 'TC-126', title: 'Sign in with valid credentials', requirement: 'REQ-001', status: 'Passed' },
  { id: 'TC-125', title: 'Reset a forgotten password', requirement: 'REQ-002', status: 'Passed' },
  { id: 'TC-124', title: 'Filter issues by status', requirement: 'REQ-004', status: 'Failed' },
  { id: 'TC-123', title: 'Export a filtered report', requirement: 'REQ-006', status: 'Not run' },
]
