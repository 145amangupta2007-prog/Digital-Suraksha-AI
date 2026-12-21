
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "Digital Suraksha AI Backend Online!"

@app.route("/health")
def health():
    return jsonify({"status": "online"})

@app.route("/check-link", methods=["POST"])
def check_link():
    data = request.get_json(silent=True) or {}
    url = data.get("url", "").strip()

    if not url:
        return jsonify({"error": "Please enter a link"}), 400

    if not url.startswith(("http://", "https://")):
        return jsonify({
            "status": "Suspicious",
            "message": "Link format is not valid. Check it carefully."
        })

    return jsonify({
        "status": "Unverified",
        "message": "Basic format check completed. This link has not been verified as safe."
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)
  
