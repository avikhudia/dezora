# Dezora Technologies

React/Vite website with a Node.js API and MySQL certificate administration and verification flow. PHP is not used.

## Certificate portal setup

The React application calls the Node.js API. The API keeps MySQL credentials on the server and stores admin sessions in HTTP-only cookies.

1. Create the `dezora_erp` MySQL database, then import `database.sql`.
2. If the database contains the earlier certificates table, add student IDs once:

   ```sql
   ALTER TABLE certificates ADD COLUMN student_id VARCHAR(80) NULL AFTER certificate_id;
   UPDATE certificates SET student_id = certificate_id WHERE student_id IS NULL;
   ALTER TABLE certificates MODIFY student_id VARCHAR(80) NOT NULL;
   CREATE UNIQUE INDEX certificates_student_id_unique ON certificates (student_id);
   ```

   Existing certificates use their certificate number as the initial student ID.
   To add the extra student profile fields to an existing certificates table, run these once:

   ```sql
   ALTER TABLE certificates ADD COLUMN guardian_name VARCHAR(160) NULL;
   ALTER TABLE certificates ADD COLUMN city VARCHAR(120) NULL;
   ALTER TABLE certificates ADD COLUMN batch_name VARCHAR(160) NULL;
   ALTER TABLE certificates ADD COLUMN mentor_name VARCHAR(160) NULL;
   ALTER TABLE certificates ADD COLUMN grade VARCHAR(80) NULL;
   ALTER TABLE certificates ADD COLUMN start_date DATE NULL;
   ALTER TABLE certificates ADD COLUMN end_date DATE NULL;
   ALTER TABLE certificates ADD COLUMN training_mode VARCHAR(40) NULL;
   ALTER TABLE certificates ADD COLUMN performance TEXT NULL;
   ```

   For an existing database, also create the course catalogue table:

   ```sql
   CREATE TABLE IF NOT EXISTS courses (
     id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
     course_name VARCHAR(160) NOT NULL UNIQUE,
     created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
   );
   ```
3. Copy `.env.example` to `.env` in the project root and set your MySQL credentials and a long random `SESSION_SECRET`. For a default local XAMPP setup, `DB_HOST=127.0.0.1`, `DB_USER=root`, and an empty `DB_PASSWORD` usually work. Node automatically loads `.env`; it is ignored by Git and must never be committed.
4. Install dependencies with `npm install`.
5. Create the first administrator with `npm run create-admin`. Enter an admin username/email and a password of at least 12 characters when prompted.
6. Start the API and website together with `npm run dev`.
7. Open `/admin` to add courses and manage student records. The form follows the certificate fields: DT prefixed Student Reg. ID and Certificate No., student and guardian details, course, batch, training dates and mode, duration, trainer/coordinator, grade, performance, and issue date. Duplicate IDs show a specific error. The admin can search, edit, revoke/restore, and delete records. Open `/verify` to verify a student ID or certificate number without signing in; saved profile details appear on the verification record.

Vite proxies `/api` requests to the Node API at `127.0.0.1:3001`. Both the API and `npm run create-admin` read the root `.env` file. In production, run the Node API behind the same origin as the built Vite app, use HTTPS, and set a strong `SESSION_SECRET` in the deployment environment.

## Hostinger deployment with GitHub

This is a single Node.js application: Express serves the API and, in production, the Vite build from `dist`. Deploy it as a **Node.js Web App** (not Hostinger's standard PHP/HTML Git deployment).

1. Push the `main` branch to the existing GitHub repository.
2. In hPanel, choose **Websites → Create Website → Web App → Import Git Repository**, then connect GitHub and select this repository and the `main` branch.
3. Use Node.js **22.x**, repository root `./`, build command `npm run build`, start command `npm start`, output directory `dist`, and entry file `server/index.js` if hPanel asks for them. Select **Other** or **Express** if automatic framework detection does not configure both build and start commands.
4. Create a Hostinger MySQL database and user, import `database.sql`, then add the required environment variables in the app's **Environment Variables** section: `NODE_ENV=production`, `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and a long random `SESSION_SECRET`. Do not upload or commit `.env`.
5. Deploy, connect the domain, and enable SSL. Create the first admin once with `npm run create-admin` using the production database credentials (or insert the bcrypt password hash directly through phpMyAdmin if your plan does not offer a command console).

Each push to the configured GitHub branch triggers a new deployment when auto-deploy is enabled. Database contents are separate from Git deployments, so they remain intact across releases.

## Website commands

- `npm run dev` starts both Vite and the Node API.
- `npm run dev:api` starts the Node API.
- `npm run create-admin` creates an administrator account.
- `npm run build` creates the production site in `dist`.
- `npm run lint` runs ESLint.
