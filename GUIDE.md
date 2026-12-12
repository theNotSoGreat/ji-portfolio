# Add a new project in 60 seconds
1. Open `yoursite.com/admin` and log in with GitHub.
2. Click **Projects → New Projects**.
3. Fill in: Title, Category, Cover image (drag and drop), Summary, Problem, Approach, Result, Tools and skills.
4. Optional: Gallery images, 3D model (.glb), Order, Featured.
5. Click **Publish**. In about a minute the project is live with its own page.

Hide a project: tick **Hide this project**. Reorder: change **Order** (1 = first).
Edit the hero, services, skills, about, links and accent colour in **Site settings**.

# One-time setup (15 minutes)
1. Create a GitHub repo `ji-portfolio` and upload this folder.
2. Edit `admin/config.yml`: set `repo: YOUR-GITHUB-USERNAME/ji-portfolio`.
3. Deploy: Netlify → Add site → Import from GitHub (build settings are in `netlify.toml`). Vercel also works (`vercel.json`).
4. Login: GitHub → Settings → Developer settings → OAuth Apps → New. Homepage = your site URL, callback = `https://api.netlify.com/auth/done`. In Netlify: Site configuration → Access & security → OAuth → Install provider → GitHub, paste the Client ID and Secret.
5. Custom domain: Netlify → Domain management.
6. Replace the placeholder email, WhatsApp, Upwork and Freelancer links in Site settings.

Images are converted to WebP (max 1600px) automatically on every deploy.
Test locally: `npx decap-server` and `npx serve .`, then open `/admin/`.
