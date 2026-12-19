# manim 스킬 썸네일 장면. LaTeX 없이 쓰려고 MathTex 대신 Text 를, 숫자 눈금 없는 축을 쓴다.
# 렌더: scripts/skill-thumbs/manim/render.sh
from manim import (Axes, BLUE_C, Circle, Create, Dot, FadeIn, GREEN_C, ORANGE, Scene, Square, Text, Transform,
                   UP, DOWN, LEFT, RIGHT, VGroup, YELLOW_C, WHITE, config)

FONT = "Apple SD Gothic Neo"
# 8:3(1600x600) 에 맞춰 프레임 높이를 줄인다. 그대로 두면 16:9 프레임이 세로로 눌려 위아래가 잘린다.
config.frame_width = 14.2222
config.frame_height = config.frame_width * 600 / 1600


class ManimThumb(Scene):
    def construct(self):
        self.camera.background_color = "#0b0f1a"
        title = Text("Manim · 수학 개념을 움직이는 그림으로", font=FONT, font_size=34, color=WHITE).to_edge(UP, buff=0.35)
        axes = Axes(x_range=[0, 6.3, 1], y_range=[-1.4, 1.4, 1], x_length=6.2, y_length=3.4,
                    axis_config={"include_numbers": False, "color": "#94a3b8"}).shift(LEFT * 2.6 + DOWN * 0.3)
        import math
        curve = axes.plot(lambda x: math.sin(x), x_range=[0, 6.3], color=BLUE_C, stroke_width=7)
        dot = Dot(axes.c2p(2.4, math.sin(2.4)), color=YELLOW_C, radius=0.13)
        label = Text("y = sin(x)", font=FONT, font_size=30, color=BLUE_C).next_to(axes, UP, buff=-0.1).shift(RIGHT * 1.6)
        circle = Circle(radius=0.9, color=ORANGE, stroke_width=7)
        square = Square(side_length=1.6, color=GREEN_C, stroke_width=7)
        shapes = VGroup(circle, square).arrange(RIGHT, buff=0.9).shift(RIGHT * 3.7 + DOWN * 0.1)
        arrow_txt = Text("Transform", font=FONT, font_size=26, color=WHITE).next_to(shapes, DOWN, buff=0.4)
        self.add(title, axes, curve, dot, label, shapes, arrow_txt)
        self.wait(0.1)
