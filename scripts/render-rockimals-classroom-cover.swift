#!/usr/bin/env swift
// Original editorial vector diagram. No app interface or asteroid photo is reproduced.
import AppKit
import Foundation

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let output = root.appendingPathComponent("assets/rockimals-blog/classroom-asteroid-discovery/cover.jpg")
let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 1200, pixelsHigh: 630,
    bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
    colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
func colour(_ r: CGFloat, _ g: CGFloat, _ b: CGFloat) -> NSColor {
    NSColor(srgbRed: r, green: g, blue: b, alpha: 1)
}
func line(_ a: NSPoint, _ b: NSPoint, _ c: NSColor, _ width: CGFloat) {
    c.setStroke(); let path = NSBezierPath(); path.move(to: a); path.line(to: b)
    path.lineWidth = width; path.lineCapStyle = .round; path.stroke()
}
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
NSGradient(starting: colour(0.025, 0.065, 0.12), ending: colour(0.075, 0.23, 0.28))!
    .draw(in: NSRect(x: 0, y: 0, width: 1200, height: 630), angle: 25)
for (x, y, radius) in [(64.0, 535.0, 2.0), (91, 80, 2), (1130, 350, 2), (605, 584, 2)] {
    colour(0.94, 0.73, 0.40).setFill()
    NSBezierPath(ovalIn: NSRect(x: x, y: y, width: radius * 2, height: radius * 2)).fill()
}
colour(0.18, 0.33, 0.38).setFill()
NSBezierPath(roundedRect: NSRect(x: 139, y: 83, width: 862, height: 447), xRadius: 28, yRadius: 28).fill()
colour(0.98, 0.96, 0.89).setFill()
NSBezierPath(roundedRect: NSRect(x: 119, y: 104, width: 862, height: 447), xRadius: 28, yRadius: 28).fill()
let ink = colour(0.12, 0.23, 0.29)
line(NSPoint(x: 170, y: 497), NSPoint(x: 380, y: 497), colour(0.74, 0.79, 0.76), 8)
line(NSPoint(x: 170, y: 472), NSPoint(x: 290, y: 472), colour(0.84, 0.86, 0.80), 6)
for (x, radius, fill) in [(280.0, 30.0, colour(0.31, 0.68, 0.72)),
                           (500.0, 60.0, colour(0.94, 0.69, 0.32)),
                           (788.0, 90.0, colour(0.87, 0.43, 0.33))] {
    fill.setFill(); let circle = NSBezierPath(ovalIn: NSRect(x: x - radius, y: 310 - radius,
        width: radius * 2, height: radius * 2)); circle.fill()
    ink.setStroke(); circle.lineWidth = 3; circle.stroke()
    line(NSPoint(x: x - radius, y: 310), NSPoint(x: x + radius, y: 310), ink, 3)
    for edge in [x - radius, x + radius] {
        line(NSPoint(x: edge, y: 298), NSPoint(x: edge, y: 322), ink, 3)
    }
    line(NSPoint(x: x - 42, y: 158), NSPoint(x: x + 42, y: 158), colour(0.78, 0.81, 0.76), 6)
}
// Clock and pencil identify a timed paper activity without language-specific lettering.
colour(0.97, 0.76, 0.40).setFill()
NSBezierPath(ovalIn: NSRect(x: 987, y: 436, width: 140, height: 140)).fill()
ink.setStroke(); let face = NSBezierPath(ovalIn: NSRect(x: 1001, y: 450, width: 112, height: 112))
face.lineWidth = 3; face.stroke()
line(NSPoint(x: 1057, y: 506), NSPoint(x: 1057, y: 545), ink, 5)
line(NSPoint(x: 1057, y: 506), NSPoint(x: 1086, y: 488), ink, 5)
line(NSPoint(x: 1042, y: 477), NSPoint(x: 1042, y: 477), ink, 1)
let pencil = NSBezierPath(); pencil.move(to: NSPoint(x: 1025, y: 125))
pencil.line(to: NSPoint(x: 1082, y: 307)); pencil.line(to: NSPoint(x: 1114, y: 297))
pencil.line(to: NSPoint(x: 1057, y: 115)); pencil.close()
colour(0.96, 0.68, 0.27).setFill(); pencil.fill()
let point = NSBezierPath(); point.move(to: NSPoint(x: 1025, y: 125))
point.line(to: NSPoint(x: 1057, y: 115)); point.line(to: NSPoint(x: 1023, y: 82)); point.close()
colour(0.88, 0.78, 0.62).setFill(); point.fill()
ink.setFill(); NSBezierPath(ovalIn: NSRect(x: 1018, y: 80, width: 10, height: 10)).fill()
NSGraphicsContext.restoreGraphicsState()
try FileManager.default.createDirectory(at: output.deletingLastPathComponent(), withIntermediateDirectories: true)
try bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!.write(to: output)
print(output.path)
