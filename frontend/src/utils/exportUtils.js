// Export enquiries to CSV
export const exportToCSV = (enquiries) => {
  const headers = ['ID', 'Student Name', 'Email', 'Phone', 'Course', 'Qualification', 'Status', 'Message', 'Submitted At'];
  
  const rows = enquiries.map(e => [
    e._id,
    e.studentName,
    e.email,
    e.phone,
    e.course,
    e.qualification,
    e.status,
    e.message || '',
    new Date(e.createdAt).toLocaleString()
  ]);
  
  const csv = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `enquiries_${Date.now()}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};

// Export enquiries to text format (PDF alternative)
export const exportToText = (enquiries) => {
  const content = enquiries.map(e => `
Student Name: ${e.studentName}
Email: ${e.email}
Phone: ${e.phone}
Course: ${e.course}
Qualification: ${e.qualification}
Status: ${e.status}
Message: ${e.message || 'N/A'}
Submitted: ${new Date(e.createdAt).toLocaleString()}
Submitted By: ${e.submittedBy?.name || 'N/A'}
${'='.repeat(60)}
  `).join('\n');
  
  const fullContent = `STUDENT ENQUIRY REPORT\n${'='.repeat(60)}\n\n${content}`;
  
  const blob = new Blob([fullContent], { type: 'text/plain;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `enquiries_report_${Date.now()}.txt`;
  link.click();
  window.URL.revokeObjectURL(url);
};