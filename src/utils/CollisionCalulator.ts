import { Area } from '../models/Area';
import { Line } from '../models/Line';
import type { Shape } from '../models/Shape';
import { ShapeType } from '../models/ShapeType';

export class CollisionCalculator{
    public static intersectAA(a1:Area, a2:Area):boolean{
        return (
            a1.minX < a2.maxX &&
            a1.maxX > a2.minX &&
            a1.minY < a2.maxY &&
            a1.maxY > a2.minY
        );
    }
    public static intersectAL(a:Area, l:Line):boolean{
        //粗判定
        // 線分の外接矩形
        const minX = Math.min(l.startX, l.endX);
        const maxX = Math.max(l.startX, l.endX);
        const minY = Math.min(l.startY, l.endY);
        const maxY = Math.max(l.startY, l.endY);

        // まずAABBで落とす
        if (
            maxX < a.minX ||
            minX > a.maxX ||
            maxY < a.minY ||
            minY > a.maxY
        ) {
            return false;
        }

        if (
            (l.startX >= a.minX &&
            l.startX <= a.maxX &&
            l.startY >= a.minY &&
            l.startY <= a.maxY)
            ||
            (l.endX >= a.minX &&
            l.endX <= a.maxX &&
            l.endY >= a.minY &&
            l.endY <= a.maxY)
        ) {
            return true;
        }


        // 矩形の4辺との交差判定
        return (
            this.intersectLL(
                l,
                new Line(a.minX, a.minY, a.maxX, a.minY) // 上辺
            ) ||
            this.intersectLL(
                l,
                new Line(a.maxX, a.minY, a.maxX, a.maxY) // 右辺
            ) ||
            this.intersectLL(
                l,
                new Line(a.maxX, a.maxY, a.minX, a.maxY) // 下辺
            ) ||
            this.intersectLL(
                l,
                new Line(a.minX, a.maxY, a.minX, a.minY) // 左辺
            )
        );
    }
    public static intersectLL(l1:Line, l2:Line):boolean{
        const cross = (ax: number, ay: number, bx: number, by: number): number => {
                return ax * by - ay * bx;
        };

        const d1x = l1.endX - l1.startX;
        const d1y = l1.endY - l1.startY;
        const d2x = l2.endX - l2.startX;
        const d2y = l2.endY - l2.startY;
        // l1 の始点から見た l2 の両端
        const c1 = cross(
            d1x,
            d1y,
            l2.startX - l1.startX,
            l2.startY - l1.startY
        );
        const c2 = cross(
            d1x,
            d1y,
            l2.endX - l1.startX,
            l2.endY - l1.startY
        );
        // l2 の始点から見た l1 の両端
        const c3 = cross(
            d2x,
            d2y,
            l1.startX - l2.startX,
            l1.startY - l2.startY
        );
        const c4 = cross(
            d2x,
            d2y,
            l1.endX - l2.startX,
            l1.endY - l2.startY
        );

        return (
            c1 * c2 <= 0 &&
            c3 * c4 <= 0
        );
    }
    public static intersect(s1: Shape, s2:Shape):boolean{
        if (s1.type === ShapeType.AREA) {
            if (s2.type === ShapeType.AREA) {
                return this.intersectAA(s1, s2);
            } else {
                return this.intersectAL(s1, s2);
            }
        } else {
            if (s2.type === ShapeType.AREA) {
                return this.intersectAL(s2, s1);
            } else {
                return this.intersectLL(s1, s2);
            }
        }
    }
    
}
