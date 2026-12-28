
from flask import request, jsonify

from validators.enquiry_validator import validate_enquiry

from models.enquiry_model import (
    create_enquiry,
    get_all_enquiries,
    get_enquiry_by_id,
    update_enquiry_status,
     delete_enquiry
)


# Create a new enquiry (POST)
def create_enquiry_controller():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "success": False,
                "message": "Invalid request. JSON data is required."
            }), 400

        errors = validate_enquiry(data)

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed",
                "errors": errors
            }), 400

        enquiry_id = create_enquiry(data)

        return jsonify({
            "success": True,
            "message": "Enquiry submitted successfully!",
            "data": {
                "id": enquiry_id
            }
        }), 201

    except Exception as error:
        print("Create Enquiry Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to submit enquiry. Please try again."
        }), 500


# Get all enquiries (GET)
def get_all_enquiries_controller():

    try:
        search = request.args.get("search", "").strip()
        status = request.args.get("status", "").strip()

        allowed_statuses = ["New", "Contacted", "Closed"]

        if status and status not in allowed_statuses:
            return jsonify({
                "success": False,
                "message": "Invalid enquiry status"
            }), 400

        enquiries = get_all_enquiries(search, status)

        return jsonify({
            "success": True,
            "count": len(enquiries),
            "data": enquiries
        }), 200

    except Exception as error:
        print("Get Enquiries Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to fetch enquiries"
        }), 500


# Get single enquiry by ID (GET)
def get_single_enquiry_controller(enquiry_id):

    try:
        enquiry = get_enquiry_by_id(enquiry_id)

        if not enquiry:
            return jsonify({
                "success": False,
                "message": "Enquiry not found"
            }), 404

        return jsonify({
            "success": True,
            "data": enquiry
        }), 200

    except Exception as error:
        print("Get Single Enquiry Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to fetch enquiry"
        }), 500



# Update enquiry status (PATCH)
def update_enquiry_status_controller(enquiry_id):

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "success": False,
                "message": "JSON data is required"
            }), 400

        status = data.get("status")

        allowed_statuses = ["New", "Contacted", "Closed"]

        if not isinstance(status, str) or status not in allowed_statuses:
            return jsonify({
                "success": False,
                "message": "Status must be New, Contacted or Closed"
            }), 400

        updated = update_enquiry_status(enquiry_id, status)

        if not updated:
            return jsonify({
                "success": False,
                "message": "Enquiry not found"
            }), 404

        return jsonify({
            "success": True,
            "message": "Enquiry status updated successfully",
            "data": {
                "id": enquiry_id,
                "status": status
            }
        }), 200

    except Exception as error:
        print("Update Status Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to update enquiry status"
        }), 500

    
# Delete enquiry (DELETE)
def delete_enquiry_controller(enquiry_id):

    try:
        deleted = delete_enquiry(enquiry_id)

        if not deleted:
            return jsonify({
                "success": False,
                "message": "Enquiry not found"
            }), 404

        return jsonify({
            "success": True,
            "message": "Enquiry deleted successfully"
        }), 200

    except Exception as error:
        print("Delete Enquiry Error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to delete enquiry"
        }), 500