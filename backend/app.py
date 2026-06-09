from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/status', methods=['GET'])
def status():
    return jsonify({
        "status": "success",
        "message": "Hello from Flask inside an AWS ECS Fargate Container!",
        "architecture": "AWS ECS + Fargate (Strategy 3)"
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
