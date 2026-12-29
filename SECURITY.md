# Security policy

## Reporting a vulnerability

Please report suspected security vulnerabilities privately to the maintainer using the contact information on [The Compound website](https://disgustinglygudexperience.lovable.app/compound/index.html). Do not post credentials, personal visitor data, or detailed exploit information in public issues or pull requests.

Include the affected component, a description of the impact, and steps to reproduce using a local or otherwise authorized test environment. Do not test against other visitors or production data without permission.

## Development and deployment

- Use a separate Supabase project for development and testing.
- Keep service-role keys, database passwords, and other sensitive credentials in server-side environment variables. Never commit them or include them in browser-delivered configuration.
- Publishable client keys are not authorization credentials; implement and review database row-level security and storage policies.
- Check authentication, upload controls, dependency advisories, and data access before releasing changes.

The project is independently maintained; there is currently no guaranteed response or patch timeline.
