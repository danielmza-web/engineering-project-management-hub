# Engineering Project Management Hub

An independent English study site based on the Rice University Engineering Project Management specialization. On Windows, double-click [Open Hub.cmd](Open%20Hub.cmd) to launch the local site with full navigation, search and interactive examples. Keep the command window open while you study.

On a new machine, install the pinned dependencies before launching. The following commands also work from an existing terminal in this directory.

```powershell
python -m pip install -r requirements.txt
python -m mkdocs serve --strict --open
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) while the server is running. Use `python -m mkdocs build --strict` to validate and build the static site into `site/`. Search and the calculators are local browser features. Serve the built folder over HTTP when previewing it.

The Markdown pages under `docs/` are the editable source. The [course map](docs/course-map.md) maps those pages to the three courses. The [industrial vision case](docs/case.md) is fictional and the same example connects the critical-path, earned-value and risk exercises. The existing Course 1 HTML guide sits outside this independent site's directory.

To publish this folder as its own GitHub repository, select **GitHub Actions** as the Pages source and run the included **Publish the Engineering Project Management Hub** workflow. DaZu links to the planned public URL, `https://pm.dazu.xyz/`. The canonical URL is configured in `mkdocs.yml`. GitHub Pages and DNS still need to be configured and verified at publication time.
