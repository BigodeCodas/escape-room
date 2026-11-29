    </main>
    <footer>
        <div id="marcos">
            <span class="circulo ativo"></span>
            <span class="circulo <?php echo $circulosPreenchidos[0] ? 'ativo' : ''; ?>"></span>
            <span class="circulo <?php echo $circulosPreenchidos[1] ? 'ativo' : ''; ?>"></span>
            <span class="circulo <?php echo $circulosPreenchidos[2] ? 'ativo' : ''; ?>"></span>
        </div>
        <progress max="1000" value=<?php echo "$valorTragetoria"?> id="caminho"></progress>
    </footer>
</body>
</html>