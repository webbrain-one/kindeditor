/**
 * Re-initialize KindEditor for dynamically added form fields in Laravel Admin hasMany
 */
$(document).on('laravel-admin-added-to-dom', function(e) {
    KindEditor.create('textarea[class*="kindeditor"], textarea[name*="kindeditor"]');
});
