<!DOCTYPE html>
<html>
<head>
    <title>React Test</title>
</head>
<body>
    <h1>Testing React Mount</h1>
    <div id="app"></div>
    <script>
        console.log('HTML loaded, #app element:', document.getElementById('app'));
    </script>
    @vite(['resources/js/app.jsx'])
</body>
</html>
