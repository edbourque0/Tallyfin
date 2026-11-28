from django.db import migrations, models
from django.utils import timezone

OLD_DEFAULT = "Your subscription to this server has expired. Contact the admin to renew your access."
NEW_DEFAULT = "Your Jellyfin access is paused for now because a payment is overdue. Send me a message and it'll be back on in a minute."


def forwards(apps, schema_editor):
    AppSettings = apps.get_model("subscriptions", "AppSettings")
    AccessEvent = apps.get_model("subscriptions", "AccessEvent")
    already_enforcing = AccessEvent.objects.filter(action="disabled", automatic=True).exists()
    for row in AppSettings.objects.all():
        changed = []
        # An install that has already cut access automatically keeps doing so; a new one waits for a review.
        if already_enforcing and row.auto_disable_started_at is None:
            row.auto_disable_started_at = timezone.now()
            changed.append("auto_disable_started_at")
        # Replace the old default only if nobody edited it.
        if row.disable_message == OLD_DEFAULT:
            row.disable_message = NEW_DEFAULT
            changed.append("disable_message")
        if changed:
            row.save(update_fields=changed)


class Migration(migrations.Migration):
    dependencies = [
        ("subscriptions", "0004_payment_due_date_undo"),
    ]

    operations = [
        migrations.AddField(
            model_name="appsettings",
            name="auto_disable_started_at",
            field=models.DateTimeField(blank=True, null=True),
        ),
        migrations.AlterField(
            model_name="appsettings",
            name="disable_message",
            field=models.CharField(
                blank=True,
                default=NEW_DEFAULT,
                help_text="Shown on the user's active Jellyfin sessions just before they are logged out.",
                max_length=300,
            ),
        ),
        migrations.RunPython(forwards, migrations.RunPython.noop),
    ]
