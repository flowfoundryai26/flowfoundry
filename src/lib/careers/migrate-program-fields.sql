-- Apply once to an EXISTING D1 database before enabling reviewed tracks.
ALTER TABLE careers_applications ADD COLUMN country TEXT;
ALTER TABLE careers_applications ADD COLUMN project_experience TEXT;
