import google.generativeai as genai
import os

# Replace this with your own key temporarily for testing
os.environ["GEMINI_API_KEY"] = "AIzaSyAhEeLfClvcvKuPVDVCnA0Ee-57j7G6xcI"

try:
    genai.configure(api_key=os.environ["GEMINI_API_KEY"])
    model = genai.GenerativeModel("models/gemini-2.5-flash")

    prompt = "Write a one-line inspirational quote about learning AI."
    response = model.generate_content(prompt)

    print("\n✅ Gemini API key is working!")
    print("AI Response:", response.text)

except Exception as e:
    print("\n❌ There was an error:")
    print(e)


