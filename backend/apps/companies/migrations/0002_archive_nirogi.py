from django.db import migrations


def archive_nirogi(apps, schema_editor):
    Company = apps.get_model("companies", "Company")
    Company.objects.filter(name__iexact="Nirogi").update(status="archived")


def noop(apps, schema_editor):
    pass


class Migration(migrations.Migration):

    dependencies = [
        ("companies", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(archive_nirogi, noop),
    ]
