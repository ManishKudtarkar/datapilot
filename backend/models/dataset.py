from sqlalchemy import (
    Column,
    String,
    Integer,
    DateTime
)

from database.db import Base

from datetime import datetime


class Dataset(Base):

    __tablename__ = "datasets"

    id = Column(
        String,
        primary_key=True
    )

    filename = Column(
        String,
        nullable=False
    )

    rows = Column(Integer)

    columns = Column(Integer)

    uploaded_at = Column(
        DateTime,
        default=datetime.utcnow
    )