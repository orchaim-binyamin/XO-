

class XO {
    active = false;
    turn = 1;
    win = 0;
    board = [];
    constructor() {
        this.cells = document.getElementsByClassName('cell');
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++)
                this.cells[i * 3 + j].addEventListener('click', () => this.makeMove(i, j));
        }
        document.getElementById('newGame').addEventListener('click', () => this.initGame());
        this.initGame();
    }
    initGame() {
        this.board = [];
        for (let i = 0; i < 3; i++) {
            this.board.push(new Array(3).fill(0));
        }
        this.turn = 1;
        this.win = 0;
        this.active = true;
        this.renderBoard();
        this.renderTurn();
    }
    makeMove(x, y) {
        if (!this.active || this.board[x][y])
            return;
        this.board[x][y] = this.turn;
        this.renderBoard();
        if (this.checkWin()) {
            this.active = false;
            this.win = this.turn;
        } else if (this.checkTie()) {
            this.active = false;
        } else {
            this.turn = -this.turn;
        }
        this.renderTurn();
    }
    checkWin() {
        for (let i = 0; i < 3; i++) {
            if (Math.abs(this.board[i][0] + this.board[i][1] + this.board[i][2])==3 ||
                Math.abs(this.board[0][i] + this.board[1][i] + this.board[2][i])==3
            ) {
                return true;
            }
        }
        return (Math.abs(this.board[0][0] + this.board[1][1] + this.board[2][2]) == 3 ||
            Math.abs(this.board[0][2] + this.board[1][1] + this.board[2][0]) == 3);
    }
    checkTie() {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (!this.board[i][j])
                    return false;
            }
        }
        return true;
    }
    renderBoard() {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                let mark = '';
                if (this.board[i][j]) {
                    mark = this.board[i][j] == 1 ? 'X' : 'O';
                }
                this.cells[i * 3 + j].innerHTML = mark;
            }
        }
    }
    renderTurn() {
        let text;
        if (this.win)
            text = (this.win == 1 ? 'X' : 'O') + ' won!' ;
        else if (!this.active)
            text = 'It\' a tie!';
        else
            text = (this.turn == 1 ? 'X' : 'O') + '\' turn';
        document.getElementById('info').innerHTML = text;
    }
}

new XO();