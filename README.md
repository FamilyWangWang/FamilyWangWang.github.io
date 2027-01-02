# FamilyWangWang Docs

Public documentation hub for FamilyWangWang learning and knowledge projects.

## Published projects

- [mathOlymp](https://familywangwang.github.io/mathOlymp/) — bilingual German–Chinese mathematics olympiad learning site
- [germanyUniResearch](https://familywangwang.github.io/germanyUniResearch/) — sanitized bilingual research on German degree subjects, universities, and research environments
- [learnLanguage](https://familywangwang.github.io/learnLanguage/) — sanitized German and English scenario and vocabulary learning site with full-text search
- [mathSystem](https://familywangwang.github.io/mathSystem/) — bilingual interactive mathematics atlas with seven labs, local progress tracking, and verified A2 wall posters
- [vSpace_CC](https://familywangwang.github.io/vSpace_CC/) — trilingual (German, Chinese, English) 3D lab for physics, mathematics, chemistry, biology, geography, computing, engineering and history with 1063 interactive lessons (338 physics, 247 maths, 190 chemistry, 98 biology, 53 geography, 52 computing, 43 engineering, 42 history) for grades 5–13
- [vSpace_ZCode](https://familywangwang.github.io/vSpace_ZCode/) — trilingual (German, Chinese, English) 3D lab "vSpace Lab" with PhysikLab, MatheLab and ChemieLab: 237 interactive lessons (124 physics, 60 maths, 53 chemistry) in 24 fields for grades 5–13

Published project content is static. Project source and editing history remain in their respective source repositories.

The public `germanyUniResearch` reading index is generated from the sanitized reader TOC with `tools/build_germany_uni_index.py`; its source Markdown remains untouched in the private project repository.

The public `learnLanguage` site is generated from its private Markdown source with `tools/build_learn_language.py`. Only sanitized HTML and search indexes are published; the source Markdown remains untouched. A source-repository workflow validates and republishes the site whenever learning content changes.

The public `mathSystem` site is a controlled static build of its private HTML source. The build adds public metadata and accessibility fixes, blocks network access, validates every local reference, and produces one-page Chinese and German A2 PDFs. Learning progress remains only in each visitor's browser.

The public `vSpace_CC` site is a plain static copy of its private source repository. A source-repository workflow checks every script, copies only the web files into `vSpace_CC/`, refuses to touch anything outside that folder, and waits until the new version is served. Learning progress remains only in each visitor's browser.

The public `vSpace_ZCode` site is the production build of a private Vite + React + TypeScript source repository. A source-repository workflow installs, checks types, lesson texts and unit tests, builds the site, copies only the build output into `vSpace_ZCode/`, refuses to touch anything outside that folder, and waits until the new version is served. Learning progress remains only in each visitor's browser.
