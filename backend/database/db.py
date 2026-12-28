from pymongo import MongoClient
from pymongo.errors import ConnectionFailure

from config import Config

client = MongoClient(
    Config.MONGO_URI,
    serverSelectionTimeoutMS=5000
)

db = client["studio_enquiry_manager"]

enquiries_collection = db["enquiries"]


def check_database_connection():
    try:
        client.admin.command("ping")
        return True

    except ConnectionFailure:
        return False