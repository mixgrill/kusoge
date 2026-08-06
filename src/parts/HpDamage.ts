export class HpDamage{
    private _life:number;
    public get life():number{
        return this._life;
    }
    public get isdead():boolean{
        return (this.life<=0);
    }
    public damage(volume:number):boolean{
        if (volume == HpDamage.INIVINCIBLE_LIFE){
            this._life=0;
        }else if(this._life == HpDamage.INIVINCIBLE_LIFE){
            //nothing todo
        }else{
            this._life -= volume;
            if (this._life <0){
                this._life = 0;
            }    
        }
        return this.isdead;
    }
    public heal(volume:number):void{
        if (volume == HpDamage.INIVINCIBLE_LIFE){
            return;
        }
        this._life += volume;
    }
    public constructor(initialLife:number){
        this._life = initialLife;
    }
    public static INIVINCIBLE_LIFE = Infinity;
}
