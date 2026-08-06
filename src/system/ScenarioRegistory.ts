import { ScenarioEntry } from "./ScenarioEntry";
const stage1Scenario: ScenarioEntry[] = [
    new ScenarioEntry(0, 'spawn', {
        type: 'player',
        x: 230,
        y: 640,
        texture: 'player'
    }),

    new ScenarioEntry(1000, 'spawn', {
        type:'e.niboshi',
        x:35,
        y:-20,
        texture:'niboshi1',
        extraInfo:{angle:40, moveAngle:90, speed:8}
    }),

    new ScenarioEntry(1200, 'spawn', {
        type:'e.niboshi',
        x:160,
        y:-20,
        texture:'niboshi2',
        extraInfo:{angle:210, flipY:true, moveAngle:90, speed:12}
    }),
    new ScenarioEntry(1400, 'spawn', {
        type:'e.niboshi',
        x:290,
        y:-20,
        texture:'niboshi1',
        extraInfo:{angle:130, flipX:true, moveAngle:90, speed:18}
    }),
    new ScenarioEntry(1600, 'spawn', {
        type:'e.niboshi',
        x:90,
        y:-20,
        texture:'niboshi2',
        extraInfo:{angle:320, moveAngle:90, speed:6}
    }),
    new ScenarioEntry(1800, 'spawn', {
        type:'e.niboshi',
        x:360,
        y:-20,
        texture:'niboshi1',
        extraInfo:{angle:80, flipX:true, moveAngle:90, speed:20}
    }),

    new ScenarioEntry(2000, 'spawn', {type:'e.niboshi', x:220, y:-20, texture:'niboshi2', extraInfo:{angle:170, moveAngle:90, speed:11}}),
    new ScenarioEntry(2200, 'spawn', {type:'e.niboshi', x:20, y:-20, texture:'niboshi1', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:9}}),
    new ScenarioEntry(2400, 'spawn', {type:'e.niboshi', x:310, y:-20, texture:'niboshi2', extraInfo:{angle:250, moveAngle:90, speed:14}}),
    new ScenarioEntry(2600, 'spawn', {type:'e.niboshi', x:120, y:-20, texture:'niboshi1', extraInfo:{angle:300, flipX:true, moveAngle:90, speed:5}}),
    new ScenarioEntry(2800, 'spawn', {type:'e.niboshi', x:390, y:-20, texture:'niboshi2', extraInfo:{angle:100, moveAngle:90, speed:19}}),

    new ScenarioEntry(3000, 'spawn', {type:'e.niboshi', x:70, y:-20, texture:'niboshi1', extraInfo:{angle:60, moveAngle:90, speed:13}}),
    new ScenarioEntry(3200, 'spawn', {type:'e.niboshi', x:180, y:-20, texture:'niboshi2', extraInfo:{angle:190, flipY:true, moveAngle:90, speed:8}}),
    new ScenarioEntry(3400, 'spawn', {type:'e.niboshi', x:330, y:-20, texture:'niboshi1', extraInfo:{angle:145, moveAngle:90, speed:16}}),
    new ScenarioEntry(3600, 'spawn', {type:'e.niboshi', x:260, y:-20, texture:'niboshi2', extraInfo:{angle:30, flipX:true, moveAngle:90, speed:10}}),
    new ScenarioEntry(3800, 'spawn', {type:'e.niboshi', x:10, y:-20, texture:'niboshi1', extraInfo:{angle:275, moveAngle:90, speed:7}}),

    new ScenarioEntry(4000, 'spawn', {type:'e.niboshi', x:145, y:-20, texture:'niboshi2', extraInfo:{angle:340, moveAngle:90, speed:15}}),
    new ScenarioEntry(4200, 'spawn', {type:'e.niboshi', x:280, y:-20, texture:'niboshi1', extraInfo:{angle:120, flipY:true, moveAngle:90, speed:18}}),
    new ScenarioEntry(4400, 'spawn', {type:'e.niboshi', x:370, y:-20, texture:'niboshi2', extraInfo:{angle:45, moveAngle:90, speed:6}}),
    new ScenarioEntry(4600, 'spawn', {type:'e.niboshi', x:95, y:-20, texture:'niboshi1', extraInfo:{angle:225, flipX:true, moveAngle:90, speed:17}}),
    new ScenarioEntry(4800, 'spawn', {type:'e.niboshi', x:210, y:-20, texture:'niboshi2', extraInfo:{angle:95, moveAngle:90, speed:12}}),

    new ScenarioEntry(5000, 'spawn', {type:'e.niboshi', x:30, y:-20, texture:'niboshi1', extraInfo:{angle:180, moveAngle:90, speed:20}}),
    new ScenarioEntry(5200, 'spawn', {type:'e.niboshi', x:160, y:-20, texture:'niboshi2', extraInfo:{angle:75, flipY:true, moveAngle:90, speed:11}}),
    new ScenarioEntry(5400, 'spawn', {type:'e.niboshi', x:300, y:-20, texture:'niboshi1', extraInfo:{angle:260, moveAngle:90, speed:9}}),
    new ScenarioEntry(5600, 'spawn', {type:'e.niboshi', x:125, y:-20, texture:'niboshi2', extraInfo:{angle:315, flipX:true, moveAngle:90, speed:14}}),
    new ScenarioEntry(5800, 'spawn', {type:'e.niboshi', x:385, y:-20, texture:'niboshi1', extraInfo:{angle:150, moveAngle:90, speed:8}}),

    new ScenarioEntry(6000, 'spawn', {type:'e.niboshi', x:75, y:-20, texture:'niboshi2', extraInfo:{angle:30, moveAngle:90, speed:16}}),
    new ScenarioEntry(6200, 'spawn', {type:'e.niboshi', x:240, y:-20, texture:'niboshi1', extraInfo:{angle:205, flipY:true, moveAngle:90, speed:13}}),
    new ScenarioEntry(6400, 'spawn', {type:'e.niboshi', x:350, y:-20, texture:'niboshi2', extraInfo:{angle:90, moveAngle:90, speed:5}}),
    new ScenarioEntry(6600, 'spawn', {type:'e.niboshi', x:185, y:-20, texture:'niboshi1', extraInfo:{angle:280, flipX:true, moveAngle:90, speed:18}}),
    new ScenarioEntry(6800, 'spawn', {type:'e.niboshi', x:15, y:-20, texture:'niboshi2', extraInfo:{angle:135, moveAngle:90, speed:10}}),

    new ScenarioEntry(7000, 'spawn', {type:'e.niboshi', x:320, y:-20, texture:'niboshi1', extraInfo:{angle:355, moveAngle:90, speed:7}}),
    new ScenarioEntry(7200, 'spawn', {type:'e.niboshi', x:105, y:-20, texture:'niboshi2', extraInfo:{angle:65, flipY:true, moveAngle:90, speed:20}}),
    new ScenarioEntry(7400, 'spawn', {type:'e.niboshi', x:270, y:-20, texture:'niboshi1', extraInfo:{angle:240, moveAngle:90, speed:12}}),
    new ScenarioEntry(7600, 'spawn', {type:'e.niboshi', x:55, y:-20, texture:'niboshi2', extraInfo:{angle:165, moveAngle:90, speed:9}}),
    new ScenarioEntry(7800, 'spawn', {type:'e.niboshi', x:395, y:-20, texture:'niboshi1', extraInfo:{angle:25, flipX:true, moveAngle:90, speed:17}}),

    new ScenarioEntry(8000, 'spawn', {type:'e.niboshi', x:175, y:-20, texture:'niboshi2', extraInfo:{angle:315, moveAngle:90, speed:6}}),
    new ScenarioEntry(8200, 'spawn', {type:'e.niboshi', x:290, y:-20, texture:'niboshi1', extraInfo:{angle:110, moveAngle:90, speed:15}}),
    new ScenarioEntry(8400, 'spawn', {type:'e.niboshi', x:85, y:-20, texture:'niboshi2', extraInfo:{angle:190, flipY:true, moveAngle:90, speed:8}}),
    new ScenarioEntry(8600, 'spawn', {type:'e.niboshi', x:340, y:-20, texture:'niboshi1', extraInfo:{angle:50, moveAngle:90, speed:19}}),
    new ScenarioEntry(8800, 'spawn', {type:'e.niboshi', x:230, y:-20, texture:'niboshi2', extraInfo:{angle:285, moveAngle:90, speed:11}}),

    new ScenarioEntry(9000, 'spawn', {type:'e.niboshi', x:40, y:-20, texture:'niboshi1', extraInfo:{angle:145, moveAngle:90, speed:14}}),
    new ScenarioEntry(9200, 'spawn', {type:'e.niboshi', x:310, y:-20, texture:'niboshi2', extraInfo:{angle:330, flipX:true, moveAngle:90, speed:7}}),
    new ScenarioEntry(9400, 'spawn', {type:'e.niboshi', x:150, y:-20, texture:'niboshi1', extraInfo:{angle:85, moveAngle:90, speed:18}}),
    new ScenarioEntry(9600, 'spawn', {type:'e.niboshi', x:385, y:-20, texture:'niboshi2', extraInfo:{angle:215, moveAngle:90, speed:10}}),
    new ScenarioEntry(9800, 'spawn', {type:'e.niboshi', x:250, y:-20, texture:'niboshi1', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:16}}),

    new ScenarioEntry(10000, 'spawn', {type:'e.konbu', x:120, y:-130, texture:'konbu'}),
    new ScenarioEntry(10100, 'spawn', {type:'e.niboshi', x:30, y:-20, texture:'niboshi1', extraInfo:{angle:180, moveAngle:90, speed:20}}),
    new ScenarioEntry(10200, 'spawn', {type:'e.niboshi', x:160, y:-20, texture:'niboshi2', extraInfo:{angle:75, flipY:true, moveAngle:90, speed:11}}),
    new ScenarioEntry(10400, 'spawn', {type:'e.niboshi', x:300, y:-20, texture:'niboshi1', extraInfo:{angle:260, moveAngle:90, speed:9}}),
    new ScenarioEntry(10600, 'spawn', {type:'e.niboshi', x:125, y:-20, texture:'niboshi2', extraInfo:{angle:315, flipX:true, moveAngle:90, speed:14}}),
    new ScenarioEntry(10800, 'spawn', {type:'e.niboshi', x:385, y:-20, texture:'niboshi1', extraInfo:{angle:150, moveAngle:90, speed:8}}),
    new ScenarioEntry(11000, 'spawn', {type:'e.konbu', x:400, y:-130, texture:'konbu'}),
    
    new ScenarioEntry(11000, 'spawn', {type:'e.niboshi', x:20, y:-20, texture:'niboshi1', extraInfo:{angle:115, moveAngle:90, speed:3}}),
    new ScenarioEntry(11200, 'spawn', {type:'e.niboshi', x:110, y:-20, texture:'niboshi2', extraInfo:{angle:230, flipY:true, moveAngle:90, speed:17}}),
    new ScenarioEntry(11400, 'spawn', {type:'e.niboshi', x:150, y:-20, texture:'niboshi1', extraInfo:{angle:85, moveAngle:90, speed:18}}),
    new ScenarioEntry(11600, 'spawn', {type:'e.niboshi', x:385, y:-20, texture:'niboshi2', extraInfo:{angle:215, moveAngle:90, speed:10}}),
    new ScenarioEntry(11800, 'spawn', {type:'e.niboshi', x:250, y:-20, texture:'niboshi1', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:16}}),
    
    new ScenarioEntry(12000, 'spawn', {type:'e.niboshi', x:220, y:-20, texture:'niboshi2', extraInfo:{angle:170, moveAngle:90, speed:11}}),
    new ScenarioEntry(12200, 'spawn', {type:'e.niboshi', x:20, y:-20, texture:'niboshi1', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:9}}),
    new ScenarioEntry(12400, 'spawn', {type:'e.niboshi', x:310, y:-20, texture:'niboshi2', extraInfo:{angle:250, moveAngle:90, speed:14}}),
    new ScenarioEntry(12600, 'spawn', {type:'e.niboshi', x:120, y:-20, texture:'niboshi1', extraInfo:{angle:300, flipX:true, moveAngle:90, speed:5}}),
    new ScenarioEntry(12800, 'spawn', {type:'e.niboshi', x:390, y:-20, texture:'niboshi2', extraInfo:{angle:100, moveAngle:90, speed:19}}),

    new ScenarioEntry(13000, 'spawn', {type:'e.niboshi', x:70, y:-20, texture:'niboshi1', extraInfo:{angle:60, moveAngle:90, speed:13}}),
    new ScenarioEntry(13200, 'spawn', {type:'e.niboshi', x:180, y:-20, texture:'niboshi2', extraInfo:{angle:190, flipY:true, moveAngle:90, speed:8}}),
    new ScenarioEntry(13400, 'spawn', {type:'e.niboshi', x:330, y:-20, texture:'niboshi1', extraInfo:{angle:145, moveAngle:90, speed:16}}),
    new ScenarioEntry(13600, 'spawn', {type:'e.niboshi', x:260, y:-20, texture:'niboshi2', extraInfo:{angle:30, flipX:true, moveAngle:90, speed:10}}),
    new ScenarioEntry(13800, 'spawn', {type:'e.niboshi', x:10, y:-20, texture:'niboshi1', extraInfo:{angle:275, moveAngle:90, speed:7}}),

    new ScenarioEntry(14000, 'spawn', {type:'e.niboshi', x:145, y:-20, texture:'niboshi2', extraInfo:{angle:340, moveAngle:90, speed:15}}),
    new ScenarioEntry(14200, 'spawn', {type:'e.niboshi', x:280, y:-20, texture:'niboshi1', extraInfo:{angle:120, flipY:true, moveAngle:90, speed:18}}),
    new ScenarioEntry(14400, 'spawn', {type:'e.niboshi', x:370, y:-20, texture:'niboshi2', extraInfo:{angle:45, moveAngle:90, speed:6}}),
    new ScenarioEntry(14600, 'spawn', {type:'e.niboshi', x:95, y:-20, texture:'niboshi1', extraInfo:{angle:225, flipX:true, moveAngle:90, speed:17}}),
    new ScenarioEntry(14800, 'spawn', {type:'e.niboshi', x:210, y:-20, texture:'niboshi2', extraInfo:{angle:95, moveAngle:90, speed:12}}),
    
    new ScenarioEntry(2000, 'spawn', {type:'e.jaga', x:220, y:-20, texture:'jagaimo', extraInfo:{angle:170, moveAngle:180, speed:110}}),
    new ScenarioEntry(2200, 'spawn', {type:'e.jaga', x:20, y:-20, texture:'jagaimo', extraInfo:{angle:150, flipY:true, moveAngle:170, speed:110}}),
    new ScenarioEntry(2400, 'spawn', {type:'e.jaga', x:310, y:-20, texture:'jagaimo', extraInfo:{angle:250, moveAngle:200, speed:140}}),
    new ScenarioEntry(2600, 'spawn', {type:'e.jaga', x:120, y:-20, texture:'jagaimo', extraInfo:{angle:180, flipX:true, moveAngle:190, speed:140}}),
    new ScenarioEntry(2800, 'spawn', {type:'e.jaga', x:390, y:-20, texture:'jagaimo', extraInfo:{angle:120, moveAngle:140, speed:190}}),

    new ScenarioEntry(3000, 'spawn', {type:'e.jaga', x:70, y:-20, texture:'jagaimo', extraInfo:{angle:60, moveAngle:160, speed:130}}),
    new ScenarioEntry(3200, 'spawn', {type:'e.jaga', x:180, y:-20, texture:'jagaimo', extraInfo:{angle:190, flipY:true, moveAngle:180, speed:120}}),
    new ScenarioEntry(3400, 'spawn', {type:'e.jaga', x:330, y:-20, texture:'jagaimo', extraInfo:{angle:145, moveAngle:190, speed:160}}),
    new ScenarioEntry(3600, 'spawn', {type:'e.jaga', x:260, y:-20, texture:'jagaimo', extraInfo:{angle:30, flipX:true, moveAngle:190, speed:110}}),
    new ScenarioEntry(3800, 'spawn', {type:'e.jaga', x:10, y:-20, texture:'jagaimo', extraInfo:{angle:275, moveAngle:190, speed:7}}),

    new ScenarioEntry(4000, 'spawn', {type:'e.jaga', x:145, y:-20, texture:'jagaimo', extraInfo:{angle:340, moveAngle:190, speed:152}}),
    new ScenarioEntry(4200, 'spawn', {type:'e.jaga', x:280, y:-20, texture:'jagaimo', extraInfo:{angle:120, flipY:true, moveAngle:170, speed:180}}),
    new ScenarioEntry(4400, 'spawn', {type:'e.jaga', x:370, y:-20, texture:'jagaimo', extraInfo:{angle:45, moveAngle:180, speed:60}}),
    new ScenarioEntry(4600, 'spawn', {type:'e.jaga', x:95, y:-20, texture:'jagaimo', extraInfo:{angle:225, flipX:true, moveAngle:190, speed:170}}),
    new ScenarioEntry(4800, 'spawn', {type:'e.jaga', x:210, y:-20, texture:'jagaimo', extraInfo:{angle:95, moveAngle:165, speed:120}}),

    new ScenarioEntry(5000, 'spawn', {type:'e.jaga', x:30, y:-20, texture:'jagaimo', extraInfo:{angle:180, moveAngle:190, speed:30}}),
    new ScenarioEntry(5200, 'spawn', {type:'e.jaga', x:160, y:-20, texture:'jagaimo', extraInfo:{angle:75, flipY:true, moveAngle:140, speed:110}}),
    new ScenarioEntry(5400, 'spawn', {type:'e.jaga', x:300, y:-20, texture:'jagaimo', extraInfo:{angle:260, moveAngle:120, speed:19}}),
    new ScenarioEntry(5600, 'spawn', {type:'e.jaga', x:125, y:-20, texture:'jagaimo', extraInfo:{angle:315, flipX:true, moveAngle:155, speed:104}}),
    new ScenarioEntry(5800, 'spawn', {type:'e.jaga', x:385, y:-20, texture:'jagaimo', extraInfo:{angle:150, moveAngle:0, speed:80}}),

    new ScenarioEntry(6000, 'spawn', {type:'e.jaga', x:75, y:-20, texture:'jagaimo', extraInfo:{angle:30, moveAngle:90, speed:160}}),
    new ScenarioEntry(6200, 'spawn', {type:'e.jaga', x:240, y:-20, texture:'jagaimo', extraInfo:{angle:205, flipY:true, moveAngle:-90, speed:130}}),
    new ScenarioEntry(6400, 'spawn', {type:'e.jaga', x:350, y:-20, texture:'jagaimo', extraInfo:{angle:90, moveAngle:75, speed:5}}),
    new ScenarioEntry(6600, 'spawn', {type:'e.jaga', x:185, y:-20, texture:'jagaimo', extraInfo:{angle:280, flipX:true, moveAngle:45, speed:18}}),
    new ScenarioEntry(6800, 'spawn', {type:'e.jaga', x:15, y:-20, texture:'jagaimo', extraInfo:{angle:135, moveAngle:130, speed:110}}),

    new ScenarioEntry(7000, 'spawn', {type:'e.jaga', x:320, y:-20, texture:'jagaimo', extraInfo:{angle:355, moveAngle:90, speed:7}}),
    new ScenarioEntry(7200, 'spawn', {type:'e.jaga', x:105, y:-20, texture:'jagaimo', extraInfo:{angle:65, flipY:true, moveAngle:90, speed:20}}),
    new ScenarioEntry(7400, 'spawn', {type:'e.jaga', x:270, y:-20, texture:'jagaimo', extraInfo:{angle:240, moveAngle:90, speed:12}}),
    new ScenarioEntry(7600, 'spawn', {type:'e.jaga', x:55, y:-20, texture:'jagaimo', extraInfo:{angle:165, moveAngle:90, speed:9}}),
    new ScenarioEntry(7800, 'spawn', {type:'e.jaga', x:395, y:-20, texture:'jagaimo', extraInfo:{angle:25, flipX:true, moveAngle:90, speed:17}}),

    new ScenarioEntry(8000, 'spawn', {type:'e.jaga', x:175, y:-20, texture:'jagaimo', extraInfo:{angle:315, moveAngle:90, speed:6}}),
    new ScenarioEntry(8200, 'spawn', {type:'e.jaga', x:290, y:-20, texture:'jagaimo', extraInfo:{angle:110, moveAngle:90, speed:15}}),
    new ScenarioEntry(8400, 'spawn', {type:'e.jaga', x:85, y:-20, texture:'jagaimo', extraInfo:{angle:190, flipY:true, moveAngle:90, speed:8}}),
    new ScenarioEntry(8600, 'spawn', {type:'e.jaga', x:340, y:-20, texture:'jagaimo', extraInfo:{angle:50, moveAngle:90, speed:19}}),
    new ScenarioEntry(8800, 'spawn', {type:'e.jaga', x:230, y:-20, texture:'jagaimo', extraInfo:{angle:285, moveAngle:90, speed:11}}),

    new ScenarioEntry(9000, 'spawn', {type:'e.jaga', x:40, y:-20, texture:'jagaimo', extraInfo:{angle:145, moveAngle:90, speed:140}}),
    new ScenarioEntry(9200, 'spawn', {type:'e.jaga', x:310, y:-20, texture:'jagaimo', extraInfo:{angle:330, flipX:true, moveAngle:90, speed:70}}),
    new ScenarioEntry(9400, 'spawn', {type:'e.jaga', x:150, y:-20, texture:'jagaimo', extraInfo:{angle:85, moveAngle:90, speed:180}}),
    new ScenarioEntry(9600, 'spawn', {type:'e.jaga', x:385, y:-20, texture:'jagaimo', extraInfo:{angle:215, moveAngle:90, speed:100}}),
    new ScenarioEntry(9800, 'spawn', {type:'e.jaga', x:250, y:-20, texture:'jagaimo', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:160}}),

    new ScenarioEntry(10100, 'spawn', {type:'e.jaga', x:30, y:-20, texture:'jagaimo', extraInfo:{angle:180, moveAngle:190, speed:200}}),
    new ScenarioEntry(10200, 'spawn', {type:'e.jaga', x:160, y:-20, texture:'jagaimo', extraInfo:{angle:75, flipY:true, moveAngle:150, speed:110}}),
    new ScenarioEntry(10400, 'spawn', {type:'e.jaga', x:300, y:-20, texture:'jagaimo', extraInfo:{angle:260, moveAngle:190, speed:90}}),
    new ScenarioEntry(10600, 'spawn', {type:'e.jaga', x:125, y:-20, texture:'jagaimo', extraInfo:{angle:315, flipX:true, moveAngle:90, speed:140}}),
    new ScenarioEntry(10800, 'spawn', {type:'e.jaga', x:385, y:-20, texture:'jagaimo', extraInfo:{angle:150, moveAngle:190, speed:80}}),
    
    new ScenarioEntry(11000, 'spawn', {type:'e.jaga', x:20, y:-20, texture:'jagaimo', extraInfo:{angle:115, moveAngle:190, speed:333}}),
    new ScenarioEntry(11200, 'spawn', {type:'e.jaga', x:110, y:-20, texture:'jagaimo', extraInfo:{angle:230, flipY:true, moveAngle:109, speed:17}}),
    new ScenarioEntry(11400, 'spawn', {type:'e.jaga', x:150, y:-20, texture:'jagaimo', extraInfo:{angle:85, moveAngle:90, speed:18}}),
    new ScenarioEntry(11600, 'spawn', {type:'e.jaga', x:385, y:-20, texture:'jagaimo', extraInfo:{angle:215, moveAngle:90, speed:10}}),
    new ScenarioEntry(11800, 'spawn', {type:'e.jaga', x:250, y:-20, texture:'jagaimo', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:16}}),
    
    new ScenarioEntry(12000, 'spawn', {type:'e.jaga', x:220, y:-20, texture:'jagaimo', extraInfo:{angle:170, moveAngle:90, speed:11}}),
    new ScenarioEntry(12200, 'spawn', {type:'e.jaga', x:20, y:-20, texture:'jagaimo', extraInfo:{angle:15, flipY:true, moveAngle:90, speed:9}}),
    new ScenarioEntry(12400, 'spawn', {type:'e.jaga', x:310, y:-20, texture:'jagaimo', extraInfo:{angle:250, moveAngle:90, speed:14}}),
    new ScenarioEntry(12600, 'spawn', {type:'e.jaga', x:120, y:-20, texture:'jagaimo', extraInfo:{angle:300, flipX:true, moveAngle:90, speed:5}}),
    new ScenarioEntry(12800, 'spawn', {type:'e.jaga', x:390, y:-20, texture:'jagaimo', extraInfo:{angle:100, moveAngle:90, speed:19}}),

    new ScenarioEntry(13000, 'spawn', {type:'e.jaga', x:70, y:-20, texture:'jagaimo', extraInfo:{angle:60, moveAngle:90, speed:13}}),
    new ScenarioEntry(13200, 'spawn', {type:'e.jaga', x:180, y:-20, texture:'jagaimo', extraInfo:{angle:190, flipY:true, moveAngle:90, speed:8}}),
    new ScenarioEntry(13400, 'spawn', {type:'e.jaga', x:330, y:-20, texture:'jagaimo', extraInfo:{angle:145, moveAngle:90, speed:16}}),
    new ScenarioEntry(13600, 'spawn', {type:'e.jaga', x:260, y:-20, texture:'jagaimo', extraInfo:{angle:30, flipX:true, moveAngle:90, speed:10}}),
    new ScenarioEntry(13800, 'spawn', {type:'e.jaga', x:10, y:-20, texture:'jagaimo', extraInfo:{angle:275, moveAngle:90, speed:7}}),

    new ScenarioEntry(14000, 'spawn', {type:'e.jaga', x:145, y:-20, texture:'jagaimo', extraInfo:{angle:340, moveAngle:90, speed:15}}),
    new ScenarioEntry(14200, 'spawn', {type:'e.jaga', x:280, y:-20, texture:'jagaimo', extraInfo:{angle:120, flipY:true, moveAngle:90, speed:18}}),
    new ScenarioEntry(14400, 'spawn', {type:'e.jaga', x:370, y:-20, texture:'jagaimo', extraInfo:{angle:45, moveAngle:90, speed:6}}),
    new ScenarioEntry(14600, 'spawn', {type:'e.jaga', x:95, y:-20, texture:'jagaimo', extraInfo:{angle:225, flipX:true, moveAngle:90, speed:17}}),
    new ScenarioEntry(14800, 'spawn', {type:'e.jaga', x:210, y:-20, texture:'jagaimo', extraInfo:{angle:95, moveAngle:90, speed:12}}),
    new ScenarioEntry(15000, 'spawn', {type:'e.boss', x:220, y:-120, texture:'boss', extraInfo:{angle:170, moveAngle:180, speed:0}}),
    new ScenarioEntry(15000, 'spawn', {type:'e.mirror', x:450, y:52, texture:'mirror', extraInfo:{angle:170, moveAngle:180, speed:0}}),
    
];
export class ScenarioRegistory{
    private static instance:ScenarioRegistory = new ScenarioRegistory();
    private catalog:Map<number, ScenarioEntry[]> = new Map();
    public getScenario(stageNo:number):ScenarioEntry[]|null{
        return this.catalog.get(stageNo) ?? null;
    }
    public static getInstance():ScenarioRegistory{
        return this.instance;
    }
    constructor(){
        this.catalog.set(1,stage1Scenario)
    }    
}