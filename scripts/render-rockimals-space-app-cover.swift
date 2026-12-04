#!/usr/bin/env swift
// Original editorial decision cards. No app UI, characters or certification marks.
import AppKit
import Foundation

let output = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
    .appendingPathComponent("assets/rockimals-blog/choosing-space-app-for-kids/cover.jpg")
let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 1200, pixelsHigh: 630,
    bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
    colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
func colour(_ r: CGFloat, _ g: CGFloat, _ b: CGFloat) -> NSColor {
    NSColor(srgbRed: r, green: g, blue: b, alpha: 1)
}
func line(_ points: [NSPoint], _ ink: NSColor, _ width: CGFloat = 7) {
    let p = NSBezierPath(); p.move(to: points[0]); points.dropFirst().forEach { p.line(to: $0) }
    ink.setStroke(); p.lineWidth = width; p.lineCapStyle = .round; p.lineJoinStyle = .round; p.stroke()
}
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
NSGradient(starting: colour(0.025, 0.065, 0.12), ending: colour(0.075, 0.23, 0.28))!
    .draw(in: NSRect(x: 0, y: 0, width: 1200, height: 630), angle: 25)
let ink = colour(0.12, 0.23, 0.29)
let accent = colour(0.27, 0.59, 0.62)
for x in [50.0, 440, 830] {
    colour(0.04, 0.12, 0.18).setFill()
    NSBezierPath(roundedRect: NSRect(x: x + 10, y: 75, width: 320, height: 460), xRadius: 25, yRadius: 25).fill()
    colour(0.98, 0.96, 0.89).setFill()
    NSBezierPath(roundedRect: NSRect(x: x, y: 85, width: 320, height: 460), xRadius: 25, yRadius: 25).fill()
    line([NSPoint(x: x + 65, y: 177), NSPoint(x: x + 255, y: 177)], colour(0.74, 0.79, 0.76), 6)
    line([NSPoint(x: x + 95, y: 150), NSPoint(x: x + 225, y: 150)], colour(0.84, 0.86, 0.80), 5)
}
// A planet and orbit: an interest in space, not an astronomical scale.
colour(0.94, 0.69, 0.32).setFill()
NSBezierPath(ovalIn: NSRect(x: 135, y: 290, width: 150, height: 150)).fill()
ink.setStroke()
let orbit = NSBezierPath(ovalIn: NSRect(x: 90, y: 330, width: 240, height: 70))
orbit.lineWidth = 7; orbit.stroke()
// Open book: shared reading.
for side in [-1.0, 1.0] {
    let p = NSBezierPath(); p.move(to: NSPoint(x: 600, y: 285))
    p.line(to: NSPoint(x: 600 + side * 104, y: 315))
    p.line(to: NSPoint(x: 600 + side * 104, y: 445))
    p.line(to: NSPoint(x: 600, y: 415)); p.close()
    accent.setFill(); p.fill(); ink.setStroke(); p.lineWidth = 5; p.stroke()
    for y in [350.0, 380] {
        line([NSPoint(x: 600 + side * 24, y: y), NSPoint(x: 600 + side * 80, y: y + 16)], colour(0.98, 0.96, 0.89), 5)
    }
}
line([NSPoint(x: 600, y: 285), NSPoint(x: 600, y: 415)], ink, 5)
// Checklist: a family decision, not a safety seal.
for y in [435.0, 365, 295] {
    line([NSPoint(x: 893, y: y), NSPoint(x: 907, y: y - 14), NSPoint(x: 931, y: y + 16)], accent, 8)
    line([NSPoint(x: 955, y: y), NSPoint(x: 1084, y: y)], ink, 7)
}
for (x, y) in [(28.0, 590.0), (410, 43), (798, 581), (1165, 45)] {
    colour(0.94, 0.73, 0.40).setFill()
    NSBezierPath(ovalIn: NSRect(x: x, y: y, width: 5, height: 5)).fill()
}
NSGraphicsContext.restoreGraphicsState()
try FileManager.default.createDirectory(at: output.deletingLastPathComponent(), withIntermediateDirectories: true)
try bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!.write(to: output)
print(output.path)
