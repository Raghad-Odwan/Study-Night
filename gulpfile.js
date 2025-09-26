import gulp from 'gulp';
import shell from 'gulp-shell';

// Build task - runs Parcel
gulp.task('build', shell.task(['parcel build index.html']));

// Default task - runs Parcel dev server
gulp.task('default', shell.task(['parcel serve index.html']));

// Test task - runs Mocha unit tests
gulp.task('test', shell.task(['mocha test/*.js']));

// Cypress task - runs Cypress E2E tests
gulp.task('cypress', shell.task(['npx cypress run']));

// Combined test task - runs both unit and e2e tests
gulp.task('test-all', gulp.series('test', 'cypress'));
