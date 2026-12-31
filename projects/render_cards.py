"""Refresh the static project cards from the checked project data."""

import html
import json
from pathlib import Path


root = Path(__file__).resolve().parent
page = root / "index.html"
projects = json.loads((root / "projects.json").read_text())


def escape(value):
    return html.escape(value, quote=True)


cards = []
for project in projects:
    details = project.get("details", {})
    detail_html = "".join(
        f"<div><dt>{label}</dt><dd>{escape(details[key])}</dd></div>"
        for label, key in (("Problem", "problem"), ("Approach", "approach"), ("Stack", "stack"))
        if key in details
    )
    article_html = (
        f'            <a href="{escape(project["article"])}" class="article-link" '
        f'aria-label="Read article about {escape(project["name"])}">Read article</a>'
        if project.get("article") else ""
    )
    cards.append(f'''    <div class="grid-item {escape(project["category"])}">
      <div class="box tilt">
        <img draggable="false" src="/assets/images/projects/{escape(project["image"])}.png" alt="{escape(project["name"])} preview" />
        <div class="content">
          <div class="tag"><h3>{escape(project["name"])}</h3></div>
          <div class="desc">
            <p>{escape(project["desc"])}</p>
            <dl class="project-details">{detail_html}</dl>
            <div class="btns">
              <a href="{escape(project["links"]["view"])}" class="btn" target="_blank" rel="noopener noreferrer"><i class="fas fa-eye"></i> Live Demo</a>
              <a href="{escape(project["links"]["code"])}" class="btn" target="_blank" rel="noopener noreferrer"><i class="fas fa-code"></i> GitHub</a>
            </div>
{article_html}
          </div>
        </div>
      </div>
    </div>''')

start_marker = b"    <!-- STATIC PROJECT CARDS START -->"
end_marker = b"    <!-- STATIC PROJECT CARDS END -->"
content = page.read_bytes()
if start_marker in content:
    start = content.index(start_marker)
    end = content.index(end_marker, start) + len(end_marker)
else:
    start = content.index(b"  </div>\r\n\r\n  <div class=\"backbtn\">", content.index(b'<div class="box-container">'))
    end = start
block = (start_marker.decode() + "\n" + "\n".join(cards) + "\n" + end_marker.decode() + "\n").replace("\n", "\r\n").encode()
page.write_bytes(content[:start] + block + content[end:])
