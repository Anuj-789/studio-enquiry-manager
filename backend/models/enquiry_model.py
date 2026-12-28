
import re
from datetime import datetime, timezone

from bson import ObjectId

from database.db import enquiries_collection

# Create a new enquiry
def create_enquiry(data):

    now = datetime.now(timezone.utc)

    enquiry = {
        "name": data["name"].strip(),
        "phone": data["phone"].strip(),
        "email": data["email"].strip(),
        "service": data["service"].strip(),
        "message": data["message"].strip(),
        "status": "New",
        "createdAt": now,
        "updatedAt": now
    }

    result = enquiries_collection.insert_one(enquiry)

    return str(result.inserted_id)

# Get all enquiries with search and status filter
def get_all_enquiries(search=None, status=None):

    query = {}

    if search:
        query["$or"] = [
            {
                "name": {
                    "$regex": re.escape(search),
                    "$options": "i"
                }
            },
            {
                "phone": {
                    "$regex": re.escape(search)
                }
            }
        ]

    if status:
        query["status"] = status

    enquiries = list(
        enquiries_collection.find(query).sort("createdAt", -1)
    )

    for enquiry in enquiries:
        enquiry["_id"] = str(enquiry["_id"])

    return enquiries

# Get a single enquiry by ID
def get_enquiry_by_id(enquiry_id):

    if not ObjectId.is_valid(enquiry_id):
        return None

    enquiry = enquiries_collection.find_one({
        "_id": ObjectId(enquiry_id)
    })

    if enquiry:
        enquiry["_id"] = str(enquiry["_id"])

    return enquiry


# Update enquiry status
def update_enquiry_status(enquiry_id, status):

    if not ObjectId.is_valid(enquiry_id):
        return False

    result = enquiries_collection.update_one(
        {"_id": ObjectId(enquiry_id)},
        {
            "$set": {
                "status": status,
                "updatedAt": datetime.now(timezone.utc)
            }
        }
    )

    return result.matched_count > 0



# Delete enquiry by ID
def delete_enquiry(enquiry_id):

    if not ObjectId.is_valid(enquiry_id):
        return False

    result = enquiries_collection.delete_one({
        "_id": ObjectId(enquiry_id)
    })

    return result.deleted_count > 0
