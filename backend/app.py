from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from database.db import check_database_connection
from routes.enquiry_routes import enquiry_bp

app = Flask(__name__)

app.config.from_object(Config)

CORS(app)

# Register API routes
app.register_blueprint(enquiry_bp)


@app.route("/")
def home():
    return jsonify({
        "success": True,
        "message": "Studio Enquiry Manager API is running!"
    })


@app.route("/health")
def health():

    if check_database_connection():
        return jsonify({
            "success": True,
            "message": "Server and MongoDB are healthy"
        })

    return jsonify({
        "success": False,
        "message": "Database connection failed"
    }), 503


if __name__ == "__main__":
    app.run(
        debug=app.config["DEBUG"],
        port=5000
    )