export const tickets = [
    {
      id: 't-1001',
      title: 'Cannot connect to VPN',
      description: 'User reports intermittent VPN connectivity errors.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T14:05:00Z'
    },
    {
      id: 't-1002',
      title: 'Email not syncing',
      description: 'Mobile device not receiving new emails.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Alex J',
      updatedAt: '2025-11-01T09:22:00Z'
    },
    {
      id: 't-1003',
      title: 'Printer offline',
      description: 'Network printer returns offline status sporadically.',
      priority: 'Low',
      status: 'On Hold',
      assignee: 'Unassigned',
      updatedAt: '2025-10-30T16:40:00Z'
    },
    {
      id: 't-1004',
      title: 'Unable to access shared drive',
      description: 'Permissions error when accessing department share.',
      priority: 'High',
      status: 'Open',
      assignee: 'Priya S',
      updatedAt: '2025-11-02T11:12:00Z'
    },
    {
      id: 't-1005',
      title: 'Software installation request',
      description: 'Requesting installation of licensed software.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Sam T',
      updatedAt: '2025-10-28T08:05:00Z'
    },
    {
      id: 't-1006',
      title: 'Critical security alert',
      description: 'Possible malware detected on workstation.',
      priority: 'Critical',
      status: 'In Progress',
      assignee: 'Security Team',
      updatedAt: '2025-11-03T02:17:00Z'
    },
    {
      id: 't-1007',
      title: 'Password reset',
      description: 'User forgot password and cannot login.',
      priority: 'Medium',
      status: 'Resolved',
      assignee: 'Chris P',
      updatedAt: '2025-11-04T13:00:00Z'
    },
    {
      id: 't-1008',
      title: 'Slow laptop performance',
      description: 'Device is slow after latest update.',
      priority: 'Medium',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-29T07:30:00Z'
    },
    {
      id: 't-1009',
      title: 'App crash on launch',
      description: 'Internal tool crashes when launched by multiple users.',
      priority: 'High',
      status: 'In Progress',
      assignee: 'DevOps',
      updatedAt: '2025-11-05T17:45:00Z'
    },
    {
      id: 't-1010',
      title: 'Monitor flickering',
      description: 'External monitor flickers intermittently.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-06T12:10:00Z'
    },
    {
      id: 't-1011',
      title: 'New user onboarding',
      description: 'Setup accounts and access for a new hire.',
      priority: 'Medium',
      status: 'On Hold',
      assignee: 'HR Ops',
      updatedAt: '2025-10-27T10:00:00Z'
    },
    {
      id: 't-1012',
      title: 'Database backup failed',
      description: 'Automated nightly backup did not complete.',
      priority: 'Critical',
      status: 'In Progress',
      assignee: 'DBA Team',
      updatedAt: '2025-11-06T22:05:00Z'
    },
    {
      id: 't-1013',
      title: 'VPN split-tunnel issue',
      description: 'Certain services not reachable through VPN split-tunnel.',
      priority: 'High',
      status: 'Open',
      assignee: 'Network Team',
      updatedAt: '2025-11-07T09:15:00Z'
    }
];

export async function GET() {
  return Response.json(tickets);
}
