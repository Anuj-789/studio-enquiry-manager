from flask import Blueprint

from controllers.enquiry_controller import (
    create_enquiry_controller,
    get_all_enquiries_controller,
    get_single_enquiry_controller,
    update_enquiry_status_controller,
     delete_enquiry_controller
)

enquiry_bp = Blueprint(
    "enquiry",
    __name__,
    url_prefix="/api/enquiries"
)

enquiry_bp.route(
    "",
    methods=["POST"]
)(create_enquiry_controller)

enquiry_bp.route(
    "",
    methods=["GET"]
)(get_all_enquiries_controller)

enquiry_bp.route(
    "/<enquiry_id>",
    methods=["GET"]
)(get_single_enquiry_controller)

enquiry_bp.route(
    "/<enquiry_id>/status",
    methods=["PATCH"]
)(update_enquiry_status_controller)

enquiry_bp.route(
    "/<enquiry_id>",
    methods=["DELETE"]
)(delete_enquiry_controller)