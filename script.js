document.getElementById('predictorForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const rank = parseInt(document.getElementById('rank').value);
  const category = document.getElementById('category').value.toUpperCase();
  const courseInput = document.getElementById('courses').value.trim();
  const preferredCourses = courseInput ? courseInput.toUpperCase().split(',').map(c => c.trim()) : [];

  fetch('data.csv')
    .then(response => response.text())
    .then(data => {
      const lines = data.split('\n').slice(1); // skip header
      const results = [];

      lines.forEach(line => {
        const [college, course, cat, closingRankStr] = line.split(',');
        const closingRank = parseInt(closingRankStr);

        if (cat.toUpperCase() === category && rank <= closingRank) {
          if (preferredCourses.length === 0 || preferredCourses.includes(course.toUpperCase())) {
            results.push({ college, course, closingRank });
          }
        }
      });

      const output = results.length ? results.map(r => `<li>${r.college} - ${r.course} (Closing Rank: ${r.closingRank})</li>`).join('') : "<p>No colleges found for given criteria.</p>";
      document.getElementById('results').innerHTML = `<ul>${output}</ul>`;
    });
});
