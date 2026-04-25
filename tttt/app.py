from flask import Flask, render_template

app = Flask(__name__)

# Этот маршрут просто открывает вашу страницу с анимацией
@app.route('/')
def index():
    return render_template('index.html')

if __name__ == '__main__':
    # Параметр threaded=True позволяет сайту работать плавнее
    app.run(debug=True, threaded=True)