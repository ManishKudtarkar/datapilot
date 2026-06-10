from sqlalchemy import Column, String, DateTime, Text
from database.db import Base
from datetime import datetime


class Report(Base):

    __tablename__ = "reports"

    id = Column(String, primary_key=True)

    dataset_id = Column(String, nullable=False)

    filename = Column(String, nullable=False)

    summary = Column(Text, nullable=True)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )
