📋 HRMS Development Roadmap (MERN + Microservices + Fastify)
| Module/Service            | Feature/Task            | Description                                                           | Status  |
| ------------------------- | ----------------------- | --------------------------------------------------------------------- | ------- |
| **Project Setup**         | Tech stack finalization | Choose Fastify + MongoDB + React/Next.js + Redis + Docker             | Pending |
|                           | Repo & env setup        | Git repo, `.env` templates, ESLint, Prettier, Husky                   | Pending |
|                           | Docker setup            | Docker-compose for MongoDB, Redis, RabbitMQ                           | Pending |
|                           | CI/CD                   | GitHub Actions/GitLab CI for auto-deployment                          | Pending |
| **Auth Service**          | User registration/login | Email/password authentication                                         | Pending |
|                           | JWT auth & refresh      | Access + refresh token implementation                                 | Pending |
|                           | RBAC                    | Role-based access (Admin, HR, Employee)                               | Pending |
|                           | Forgot/reset password   | Password recovery via email                                           | Pending |
| **Employee Service**      | Employee onboarding     | Add employee, assign department/designation                           | Pending |
|                           | Employee profile        | CRUD employee data                                                    | Pending |
|                           | Department management   | Add/update/remove departments                                         | Pending |
|                           | Employee directory      | Search/filter employee list                                           | Pending |
| **Attendance Service**    | Clock-in/out            | Employees mark daily presence                                         | Pending |
|                           | Attendance tracking     | Daily, weekly, monthly logs                                           | Pending |
|                           | Reports                 | Export attendance reports                                             | Pending |
| **Leave Service**         | Apply leave             | Employee requests leave                                               | Pending |
|                           | Approve/reject leave    | Manager/HR approvals                                                  | Pending |
|                           | Leave balance tracking  | Track available vs. used leaves                                       | Pending |
| **Payroll Service**       | Salary setup            | Define salary components (basic, HRA, etc.)                           | Pending |
|                           | Payroll processing      | Monthly salary calculation                                            | Pending |
|                           | Payslip generation      | PDF salary slips                                                      | Pending |
|                           | Tax deductions          | Simple tax/ESI/PF handling                                            | Pending |
| **Performance Service**   | Goals/OKRs              | Employees set and track goals                                         | Pending |
|                           | Evaluations             | HR/Manager performance review                                         | Pending |
|                           | Reports                 | Performance reports & charts                                          | Pending |
| **Recruitment Service**   | Job postings            | Publish job openings                                                  | Pending |
|                           | Applications            | Track candidate applications                                          | Pending |
|                           | Interviews              | Schedule/manage interviews                                            | Pending |
|                           | Offer management        | Generate/send offer letters                                           | Pending |
| **Notification Service**  | Email notifications     | Nodemailer for leave approvals, payroll, etc.                         | Pending |
|                           | Push notifications      | Web/mobile notifications (optional)                                   | Pending |
|                           | Event triggers          | Notify on important actions (leave approved, payroll done)            | Pending |
| **API Gateway**           | Routing                 | Route requests to microservices                                       | Pending |
|                           | Centralized auth        | Verify JWTs at the gateway level                                      | Pending |
|                           | Rate limiting & logging | Prevent abuse, central log collection                                 | Pending |
| **Frontend (React/Next)** | Login/Signup UI         | User login & register pages                                           | Pending |
|                           | Employee dashboard      | Employee homepage (attendance, leaves, payroll summary)               | Pending |
|                           | Attendance UI           | Mark/view attendance                                                  | Pending |
|                           | Leave UI                | Apply & track leaves                                                  | Pending |
|                           | Payroll UI              | View/download payslips                                                | Pending |
|                           | Recruitment UI          | Job openings, application status                                      | Pending |
|                           | Admin panel             | HR/Admin control panel                                                | Pending |
| **Infra & Monitoring**    | Logging                 | Pino/Winston centralized logging                                      | Pending |
|                           | Monitoring              | Prometheus + Grafana / ELK stack                                      | Pending |
|                           | Scaling                 | Kubernetes/docker-swarm for scaling microservices                     | Pending |
| **Future Enhancements**   | Multi-tenancy           | Org-level isolation (separate DB per tenant or tenantId in shared DB) | Pending |
|                           | Mobile app              | React Native app for employees                                        | Pending |
|                           | AI analytics            | Predict attrition, performance insights                               | Pending |
