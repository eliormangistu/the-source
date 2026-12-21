import os

import pytest

from app.services.email import send_email

TEST_EMAIL_TO = os.getenv("TEST_EMAIL_TO")


@pytest.mark.integration
@pytest.mark.skipif(not TEST_EMAIL_TO, reason="TEST_EMAIL_TO is not set")
def test_send_email():
    """Sends a real email through the configured provider (opt-in)."""
    result = send_email(
        to=TEST_EMAIL_TO,
        subject="The Source - Email Test",
        html="""
            <h2>Hello!</h2>
            <p>Your email service is working.</p>
        """,
    )

    assert result is True
