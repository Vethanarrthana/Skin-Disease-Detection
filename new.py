from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
import os
import tensorflow as tf
from tensorflow.keras.preprocessing import image
import numpy as np

model = tf.keras.models.load_model(r"C:\Users\vetha\Downloads\Edureka.h5")
labels = ['Cellulitis', 'Impetigo', 'Athlete\'s Foot', 'Nail Fungus', 'Ringworm', 'Cutaneous Larva Migrans', 'Chickenpox', 'Shingles']
import pandas as pd
import os
df = pd.read_csv(r"C:\Users\vetha\OneDrive\Documents\SKIN DISEASE DETECTION\text-file.csv",sep="\t")
def predict(img_path):
    img = image.load_img(img_path, target_size=(224, 224))
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array = img_array / 255.0
    predictions = model.predict(img_array)
    c = np.argmax(predictions[0])
    x = labels[c]
    desc = labels[c]
    for i in range(len(df)):
        if df.Disease[i].lower() == x.lower():
            desc += " --    " +df.Description[i]
    return desc

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

@app.route('/upload-image/<uuid>', methods=['POST'])
def upload_image(uuid):
    data = request.get_json()
    base64_image = data.get('base64')

    if not base64_image:
        return jsonify({"error": "No image provided"}), 400

    # Decode the base64 string
    image_data = base64.b64decode(base64_image.split(',')[1])

    # Save the image file
    path = f"{uuid}.jpeg"
    with open(path, "wb") as image_file:
        image_file.write(image_data)

    prediction = predict(path)
    os.remove(path)  # Corrected file extension to .jpeg

    return jsonify({"message": prediction}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
