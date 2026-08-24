"use client"

import * as React from "react"
import { ContentLayout } from "@/components/layout/dashboard/content-layout"
import { SelectLogsModal, type SelectedLog } from "@/components/features/activity/select-logs-modal"
import { DemoScenario } from "@/components/features/ai-reporting/demo/DemoScenario"
import { DemoChatBubble } from "@/components/features/ai-reporting/demo/DemoChatBubble"
import { DemoTypingIndicator } from "@/components/features/ai-reporting/demo/DemoTypingIndicator"
import {
    FileText,
    ArrowUp,
    X
} from "lucide-react"

import type { ChatBlock } from "@/components/features/ai-reporting/demo/DemoScenario"

interface AttachedFile {
    name: string
    size: string
}

interface Message {
    id: string;
    role: "user" | "assistant";
    prompt?: string;
    blocks?: ChatBlock[];
    isReport?: boolean;
}

export default function AIReportingPage() {
    const [messages, setMessages] = React.useState<Message[]>([])
    const [stepIndex, setStepIndex] = React.useState(0)
    const [prompt, setPrompt] = React.useState("")
    const [isLogsModalOpen, setIsLogsModalOpen] = React.useState(false)
    const [selectedLogs, setSelectedLogs] = React.useState<SelectedLog[]>([])
    const [attachedFiles, setAttachedFiles] = React.useState<AttachedFile[]>([])
    const [isGenerating, setIsGenerating] = React.useState(false)
    
    const fileInputRef = React.useRef<HTMLInputElement>(null)
    const textareaRef = React.useRef<HTMLTextAreaElement>(null)
    const messagesEndRef = React.useRef<HTMLDivElement>(null)

    // Reset textarea height when prompt is cleared
    React.useEffect(() => {
        if (!prompt && textareaRef.current) {
            textareaRef.current.style.height = "48px"
        }
    }, [prompt])

    // Scroll to bottom when messages or typing indicator changes
    React.useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages, isGenerating])

    const handleSelectLogsConfirm = (logs: SelectedLog[]) => {
        setSelectedLogs(logs)
    }

    const handleRemoveLog = (id: string | number) => {
        setSelectedLogs(selectedLogs.filter(log => log.id !== id))
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const filesList: AttachedFile[] = []
            for (let i = 0; i < e.target.files.length; i++) {
                const file = e.target.files[i]
                const sizeInMB = (file.size / (1024 * 1024)).toFixed(2)
                filesList.push({
                    name: file.name,
                    size: `${sizeInMB} MB`
                })
            }
            setAttachedFiles([...attachedFiles, ...filesList])
        }
    }

    const handleRemoveFile = (index: number) => {
        setAttachedFiles(attachedFiles.filter((_, idx) => idx !== index))
    }

    const handleTriggerAddFile = () => {
        fileInputRef.current?.click()
    }

    const handleSend = () => {
        if (isGenerating) return

        if (stepIndex >= DemoScenario.length) {
            alert("Demo scenario completed! Resetting chat.")
            setMessages([])
            setStepIndex(0)
            setSelectedLogs([])
            setAttachedFiles([])
            setPrompt("")
            return
        }

        const currentScenario = DemoScenario[stepIndex]

        // 1. Immediately append user bubble
        const userMsgId = `user-${Date.now()}`
        setMessages((prev) => [
            ...prev,
            {
                id: userMsgId,
                role: "user",
                prompt: currentScenario.prompt
            }
        ])

        // Clear input form
        setPrompt("")
        setSelectedLogs([])
        setAttachedFiles([])

        // 2. Start typing indicator
        setIsGenerating(true)

        // 3. Jeda delay (1.5s) then append AI component
        setTimeout(() => {
            setIsGenerating(false)
            const assistantMsgId = `assistant-${Date.now()}`
            setMessages((prev) => [
                ...prev,
                {
                    id: assistantMsgId,
                    role: "assistant",
                    blocks: currentScenario.blocks,
                    isReport: currentScenario.isReport
                }
            ])
            setStepIndex((prev) => prev + 1)
        }, currentScenario.delay)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    const handleDownload = (reportTitle: string) => {
        alert(`Download feature for "${reportTitle}" coming soon!`);
    }

    const hasMessages = messages.length > 0

    return (
        <ContentLayout>
            {/* Inject Google Font Archivo */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@600&display=swap');
                .font-archivo {
                    font-family: 'Archivo', sans-serif;
                }
            `}</style>

            <div className="w-full h-[calc(100vh-140px)] flex flex-col relative">
                
                {/* 1. CHAT HISTORY AREA (Scrolls only, full width for far-right scrollbar) */}
                <div className="flex-1 overflow-y-auto w-full pt-8 pb-52">
                    {!hasMessages ? (
                        /* INITIAL LANDING STATE (Textfield in the center) */
                        <div className="h-full flex flex-col items-center justify-center space-y-8 pb-20 px-6">
                            <div className="text-center flex flex-col items-center justify-center">
                                <h1 className="font-archivo text-[36px] font-semibold text-black dark:text-white leading-[150%] max-w-[546px] text-center">
                                    Create Waste Management Reports Faster with AI
                                </h1>
                            </div>

                            {/* Centered Composer */}
                            <div className="bg-white dark:bg-gray-800 border border-[#D9D9D9] rounded-[12px] w-full max-w-[874px] min-h-[128px] flex flex-col justify-between p-4 shadow-sm">
                                <div className="flex-1 flex flex-col">
                                    <textarea
                                        aria-label="Report prompt"
                                        ref={textareaRef}
                                        value={prompt}
                                        onChange={(e) => {
                                            setPrompt(e.target.value)
                                            e.target.style.height = "48px"
                                            e.target.style.height = `${Math.min(e.target.scrollHeight, 240)}px`
                                        }}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Describe the waste management report you want to generate..."
                                        className="w-full outline-none border-none resize-none text-[15px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 bg-transparent py-1 overflow-y-auto"
                                        style={{ height: "48px" }}
                                    />

                                    {/* Chips List */}
                                    {(selectedLogs.length > 0 || attachedFiles.length > 0) && (
                                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                                            {selectedLogs.map((log) => (
                                                <div
                                                    key={log.id}
                                                    className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-700 font-medium"
                                                >
                                                    <span className="truncate max-w-[150px]">{log.site} ({log.volume})</span>
                                                    <button type="button"
                                                        onClick={() => handleRemoveLog(log.id)}
                                                        className="p-0.5 hover:bg-blue-100 rounded-full text-blue-500 hover:text-blue-700"
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            ))}

                                            {attachedFiles.map((file, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-xs text-emerald-700 font-medium"
                                                >
                                                    <FileText className="w-3.5 h-3.5" />
                                                    <span className="truncate max-w-[150px]">{file.name}</span>
                                                    <button type="button"
                                                        onClick={() => handleRemoveFile(index)}
                                                        className="p-0.5 hover:bg-emerald-100 rounded-full text-emerald-500 hover:text-emerald-700"
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Bottom Actions Bar */}
                                <div className="flex items-center justify-between px-2 bg-white dark:bg-gray-800 pt-2.5">
                                    <div className="flex items-center gap-2">
                                        <button type="button"
                                            onClick={() => setIsLogsModalOpen(true)}
                                            className="flex items-center gap-2 px-4 py-2 bg-[#E9EBF0] hover:bg-[#DEE0E6] text-[13px] font-medium text-black rounded-full"
                                        >
                                            <i className="fi fi-rr-list flex items-center text-black text-sm"></i>
                                            <span>Select Activity Log</span>
                                        </button>

                                        <button type="button"
                                            onClick={handleTriggerAddFile}
                                            className="flex items-center gap-2 px-4 py-2 bg-[#E9EBF0] hover:bg-[#DEE0E6] text-[13px] font-medium text-black rounded-full"
                                        >
                                            <i className="fi fi-rr-file-add flex items-center text-black text-sm"></i>
                                            <span>Add Files</span>
                                        </button>
                                        <input
                                            aria-label="Attach report files"
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleFileChange}
                                            multiple
                                            className="hidden"
                                        />
                                    </div>

                                    <button type="button"
                                        onClick={handleSend}
                                        className="p-2 bg-[#0052FF] text-white rounded-[8px] transition-all hover:bg-blue-700 flex items-center justify-center w-[36px] h-[36px]"
                                    >
                                        <ArrowUp className="w-4 h-4 font-bold" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* ACTIVE CHAT LIST */
                        <div className="w-full max-w-4xl mx-auto px-6 space-y-4">
                            {messages.map((msg) => (
                                <DemoChatBubble
                                    key={msg.id}
                                    role={msg.role}
                                    prompt={msg.prompt}
                                    blocks={msg.blocks}
                                    isReport={msg.isReport}
                                    onDownload={
                                        msg.role === "assistant" && msg.isReport
                                            ? () => handleDownload(msg.blocks?.[0]?.title || "Report")
                                            : undefined
                                    }
                                />
                            ))}

                            {isGenerating && <DemoTypingIndicator />}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                {/* 2. STICKY BOTTOM INPUT (Only visible when chat has started) */}
                {hasMessages && (
                    <div className="absolute bottom-12 left-6 right-6 flex justify-center z-10">
                        <div className="w-full max-w-[874px] bg-white dark:bg-gray-800 border border-[#D9D9D9] rounded-[12px] min-h-[128px] flex flex-col justify-between p-4 shadow-lg">
                            <div className="flex-1 flex flex-col">
                                <textarea
                                    aria-label="Report prompt"
                                    ref={textareaRef}
                                    value={prompt}
                                    onChange={(e) => {
                                        setPrompt(e.target.value)
                                        e.target.style.height = "48px"
                                        e.target.style.height = `${Math.min(e.target.scrollHeight, 240)}px`
                                    }}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Describe the waste management report you want to generate..."
                                    className="w-full outline-none border-none resize-none text-[15px] text-gray-900 dark:text-gray-100 placeholder:text-gray-400 bg-transparent py-1 overflow-y-auto"
                                    style={{ height: "48px" }}
                                />

                                {/* Chips List */}
                                {(selectedLogs.length > 0 || attachedFiles.length > 0) && (
                                    <div className="flex flex-wrap gap-2 mt-2 pt-2 border-t border-gray-100">
                                        {selectedLogs.map((log) => (
                                            <div
                                                key={log.id}
                                                className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-700 font-medium"
                                            >
                                                <span className="truncate max-w-[150px]">{log.site} ({log.volume})</span>
                                                <button type="button"
                                                    onClick={() => handleRemoveLog(log.id)}
                                                    className="p-0.5 hover:bg-blue-100 rounded-full text-blue-500 hover:text-blue-700"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ))}

                                        {attachedFiles.map((file, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-xs text-emerald-700 font-medium"
                                            >
                                                <FileText className="w-3.5 h-3.5" />
                                                <span className="truncate max-w-[150px]">{file.name}</span>
                                                <button type="button"
                                                    onClick={() => handleRemoveFile(index)}
                                                    className="p-0.5 hover:bg-emerald-100 rounded-full text-emerald-500 hover:text-emerald-700"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Bottom Actions Bar */}
                            <div className="flex items-center justify-between px-2 bg-white dark:bg-gray-800 pt-2.5">
                                <div className="flex items-center gap-2">
                                    <button type="button"
                                        onClick={() => setIsLogsModalOpen(true)}
                                        className="flex items-center gap-2 px-4 py-2 bg-[#E9EBF0] hover:bg-[#DEE0E6] text-[13px] font-medium text-black rounded-full"
                                    >
                                        <i className="fi fi-rr-list flex items-center text-black text-sm"></i>
                                        <span>Select Activity Log</span>
                                    </button>

                                    <button type="button"
                                        onClick={handleTriggerAddFile}
                                        className="flex items-center gap-2 px-4 py-2 bg-[#E9EBF0] hover:bg-[#DEE0E6] text-[13px] font-medium text-black rounded-full"
                                    >
                                        <i className="fi fi-rr-file-add flex items-center text-black text-sm"></i>
                                        <span>Add Files</span>
                                    </button>
                                    <input
                                        aria-label="Attach report files"
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileChange}
                                        multiple
                                        className="hidden"
                                    />
                                </div>

                                <button type="button"
                                    onClick={handleSend}
                                    className="p-2 bg-[#0052FF] text-white rounded-[8px] transition-all hover:bg-blue-700 flex items-center justify-center w-[36px] h-[36px]"
                                >
                                    <ArrowUp className="w-4 h-4 font-bold" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Select Logs Modal */}
            <SelectLogsModal
                isOpen={isLogsModalOpen}
                onClose={() => setIsLogsModalOpen(false)}
                onConfirm={handleSelectLogsConfirm}
                initialSelectedIds={selectedLogs.map(l => l.id)}
            />
        </ContentLayout>
    )
}
