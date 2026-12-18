function ContributionsSection() {
  const contributions = [
    {
      library: "icalendar",
      libraryDescription: "Python library for parsing and generating iCalendar files",
      title: "Add icalendar.parse for iCal, jCal and xCal",
      description: "Added a new public parse() function that detects whether input is iCalendar, jCal, or xCal and calls the matching parser. Supports bytes, file paths, and binary files, with an option to return multiple calendars. Included tests, API docs, and a how-to guide.",
      toolsAndSkills: ["Python", "Open Source", "Testing", "Documentation"],
      status: "Merged",
      prLink: "https://github.com/PyCalendar/icalendar/pull/1977",
      issueLink: "https://github.com/PyCalendar/icalendar/issues/1917"
    }
  ];

  const linkStyle = { color: '#00ffcc', textDecoration: 'none', fontSize: '14px' };

  return (
    <div id="contributions" style={{ padding: '50px 20px', textAlign: 'center', borderTop: '1px solid #333' }}>
      <h2 style={{ color: '#fff' }}>Open Source Contributions</h2>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {contributions.map((contribution, index) => (
          <div key={index} style={{
            border: '1px solid #00ffcc',
            padding: '20px',
            borderRadius: '8px',
            width: '250px'
          }}>
            <h3 style={{ marginTop: '0', marginBottom: '4px' }}>{contribution.library}</h3>
            <p style={{ fontSize: '13px', color: '#aaa', marginTop: '0' }}>{contribution.libraryDescription}</p>

            <span style={{
              display: 'inline-block',
              padding: '2px 10px',
              borderRadius: '12px',
              fontSize: '12px',
              fontWeight: 'bold',
              color: '#000',
              backgroundColor: '#00ffcc'
            }}>
              {contribution.status}
            </span>

            <p style={{ fontWeight: 'bold' }}>{contribution.title}</p>
            <p>{contribution.description}</p>
            <p style={{ fontSize: '14px', color: '#ccc' }}>
              <strong style={{ color: '#00ffcc' }}>Tools & Skills:</strong> {contribution.toolsAndSkills.join(', ')}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
              <a href={contribution.prLink} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                View PR
              </a>
              <a href={contribution.issueLink} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                View Issue
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContributionsSection;
