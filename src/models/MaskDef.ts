export class MaskDef{
    public static readonly PLAYER = 1;
    public static readonly ENEMY = 1<<1;
    public static readonly POWER_UP = 1<<2;
    public static readonly PLAYER_BULLET = 1<<3;
    public static readonly ENEMY_BULLET = 1<<4;
    public static readonly ALL = this.PLAYER | this.ENEMY | this.PLAYER_BULLET | this.ENEMY_BULLET;
}