import Image from "next/image";

export default function PatientPage() {
    return (
        <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
                <div className="mb-8 h-1.5 w-16 rounded-full bg-orange-700" />

                <div className="space-y-5">
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <div className="grid gap-6 sm:grid-cols-[1fr_15rem] sm:items-center">
                            <div>
                                <h1 className="text-xl font-semibold text-slate-900">
                                    Plan your visit
                                </h1>
                                <p className="mt-3 leading-7 text-slate-600">
                                    State Cancer Institute, Opposite GMCH, GMC Hospital Rd, Bhangagarh , Guwahati, Assam 781032
                                </p>
                            </div>
                            <Image
                                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=720&q=80"
                                alt="Hospital building entrance"
                                width={720}
                                height={480}
                                unoptimized
                                className="h-44 w-full rounded-xl object-cover sm:h-40"
                            />
                        </div>
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <h2 className="text-xl font-semibold text-slate-900">
                            New patient registration
                        </h2>
                        <div className="mt-3 space-y-3 leading-7 text-slate-600">
                            <p>
                                Patients can register at the hospital registration counter. For
                                convenience, scan the self-registration QR code at the hospital
                                to open the registration link and enter the requested details.
                            </p>
                            <p>
                                Bring a government-issued photo ID, a mobile number, and any
                                referral letters, previous prescriptions, test reports, or
                                treatment records you have. Registration staff will confirm
                                which documents are required.
                            </p>
                            <p>
                                After submitting the form, follow the instructions provided
                                onscreen. Registration staff can help complete or verify your
                                details at the counter. Keep your registration number or card
                                and any confirmation message for future visits.
                            </p>
                        </div>
                        <Image
                            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80"
                            alt="Healthcare professional speaking with a patient"
                            width={1200}
                            height={600}
                            unoptimized
                            className="mt-6 h-52 w-full rounded-xl object-cover sm:h-64"
                        />
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <h2 className="text-xl font-semibold text-slate-900">
                            Admission and discharge
                        </h2>
                        <div className="mt-3 space-y-3 leading-7 text-slate-600">
                            <p>
                                <strong>Admission:</strong> If the treating doctor recommends
                                admission, visit the designated admission desk. Staff will
                                check bed availability, explain the admission process, and
                                advise which documents and forms are needed. Bring the
                                patient’s registration details, identification, and relevant
                                medical records. Review any cost information and consent forms
                                with staff before proceeding.
                            </p>
                            <p>
                                <strong>During the stay:</strong> Follow ward guidance on
                                visitors, attendants, meals, and patient belongings. Ask the
                                ward team or billing desk about charges, payment methods, and
                                any available financial assistance.
                            </p>
                            <p>
                                <strong>Discharge:</strong> Discharge takes place after the
                                treating team confirms the patient is ready. Collect the
                                discharge summary, prescriptions, follow-up instructions, and
                                any reports or records provided. Complete billing and other
                                required formalities, and ask staff to clarify medicines,
                                wound care, diet, or when to seek medical help before leaving.
                            </p>
                            <p>
                                Admission, attendant, billing, and discharge procedures may
                                vary. Follow the latest instructions from hospital staff.
                            </p>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                        <h2 className="text-xl font-semibold text-slate-900">
                            Patient support
                        </h2>
                        <div className="mt-3 space-y-3 leading-7 text-slate-600">
                            <p>
                                For emotional, practical, or care-related concerns, speak with
                                the treating doctor or ward staff, who can explain the support
                                available and direct you to the appropriate team.
                            </p>
                            <p>
                                Ask the care team whether counselling, nutrition advice, pain
                                management, palliative care, or social support is available for
                                your needs. Availability and referral arrangements may vary.
                            </p>
                            <p>
                                Patients and attendants should tell the care team about
                                uncontrolled pain, difficulty eating, emotional distress, or
                                concerns with care so they can advise on appropriate next steps.
                            </p>
                        </div>
                        <Image
                            src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&q=80"
                            alt="Doctor providing support during a patient consultation"
                            width={1200}
                            height={600}
                            unoptimized
                            className="mt-6 h-52 w-full rounded-xl object-cover sm:h-64"
                        />
                    </section>
                </div>
            </div>
        </main>
    );
}