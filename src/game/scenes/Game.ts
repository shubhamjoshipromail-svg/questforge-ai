import { Scene } from 'phaser';

export class Game extends Scene
{
    private player: Phaser.GameObjects.Rectangle;
    private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
    private wasd: Record<string, Phaser.Input.Keyboard.Key>;
    private playerSpeed = 220;

    constructor ()
    {
        super('Game');
    }

    create ()
    {
        const width = this.scale.width;
        const height = this.scale.height;

        this.cameras.main.setBackgroundColor(0x5fbf54);

        this.add.rectangle(width * 0.5, height * 0.5, 150, height, 0x2f84d8);
        this.add.rectangle(width * 0.5, height * 0.5, 210, 92, 0x8b5a2b);

        this.add.rectangle(430, 332, 32, 42, 0x7a4a22);
        this.add.rectangle(650, 238, 70, 70, 0x9a9a9a);
        this.add.rectangle(650, 200, 38, 28, 0xb8b8b8);

        this.player = this.add.rectangle(250, 520, 34, 34, 0xffd23f);

        this.add.text(24, 20, 'QuestForge AI', {
            fontFamily: 'Arial Black',
            fontSize: 34,
            color: '#ffffff',
            stroke: '#163016',
            strokeThickness: 6
        });

        this.cursors = this.input.keyboard!.createCursorKeys();
        this.wasd = this.input.keyboard!.addKeys('W,A,S,D') as Record<string, Phaser.Input.Keyboard.Key>;
    }

    update (_time: number, delta: number)
    {
        const moveDistance = this.playerSpeed * (delta / 1000);
        let horizontal = 0;
        let vertical = 0;

        if (this.cursors.left.isDown || this.wasd.A.isDown)
        {
            horizontal -= 1;
        }
        if (this.cursors.right.isDown || this.wasd.D.isDown)
        {
            horizontal += 1;
        }
        if (this.cursors.up.isDown || this.wasd.W.isDown)
        {
            vertical -= 1;
        }
        if (this.cursors.down.isDown || this.wasd.S.isDown)
        {
            vertical += 1;
        }

        if (horizontal !== 0 && vertical !== 0)
        {
            horizontal *= Math.SQRT1_2;
            vertical *= Math.SQRT1_2;
        }

        this.player.x = Phaser.Math.Clamp(this.player.x + horizontal * moveDistance, 17, this.scale.width - 17);
        this.player.y = Phaser.Math.Clamp(this.player.y + vertical * moveDistance, 17, this.scale.height - 17);
    }
}
